import React, { createContext, useContext, useState, useEffect } from 'react';
import { Platform } from 'react-native';
import axios from 'axios';
import { storage } from '../utils/storage';

const AuthContext = createContext({});
const API_BASE_URL = 'http://localhost:8000'; // Your FastAPI backend URL

const authApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

authApi.interceptors.request.use(async (config) => {
  const token = await storage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = await storage.getItem('refresh_token');
        if (refreshToken) {
        const res = await axios.post(`${API_BASE_URL}/users/refresh-token`, {
          refresh_token: refreshToken,
        });
          const { access_token } = res.data;
          await storage.setItem('access_token', access_token);
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return authApi(originalRequest);
        }
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError);
        await storage.removeItem('access_token');
        await storage.removeItem('refresh_token');
        await storage.removeItem('user_data');
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const token = await storage.getItem('access_token');
      const userData = await storage.getItem('user_data');
      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const formData = new URLSearchParams();
      formData.append('username', email);
      formData.append('password', password);
      const response = await axios.post(`${API_BASE_URL}/users/login`, formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      if (response.data.access_token) {
        await storage.setItem('access_token', response.data.access_token);
        await storage.setItem('refresh_token', response.data.refresh_token);
        await storage.setItem('user_data', JSON.stringify(response.data.user));
        setUser(response.data.user);
        setIsAuthenticated(true);
        return { success: true, user: response.data.user };
      }
    } catch (error) {
      console.error('Login error:', error.response?.data?.detail || error.message);
      return { success: false, error: error.response?.data?.detail || 'Login failed' };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authApi.post(`${API_BASE_URL}/users/register`, userData);
      if (response.data.email) {
        const loginResponse = await login(userData.email, userData.password);
        if (loginResponse.success) {
          return { success: true, user: loginResponse.user };
        } else {
          return { success: false, error: 'Registration successful, but login failed. Please try logging in manually.' };
        }
      }
    } catch (error) {
      console.error('Registration error:', error.response?.data?.detail || error.message);
      return { success: false, error: error.response?.data?.detail || 'Registration failed' };
    }
  };

  const logout = async () => {
    try {
      console.log('Logging out user...');
      console.log('Current user before logout:', user);
      console.log('Current isAuthenticated before logout:', isAuthenticated);
      
      // Clear storage first
      console.log('Removing access_token...');
      await storage.removeItem('access_token');
      console.log('Removing refresh_token...');
      await storage.removeItem('refresh_token');
      console.log('Removing user_data...');
      await storage.removeItem('user_data');
      
      // Update state synchronously
      console.log('Setting user to null...');
      setUser(null);
      console.log('Setting isAuthenticated to false...');
      setIsAuthenticated(false);
      
      // Force a small delay to ensure state updates are processed
      await new Promise(resolve => setTimeout(resolve, 100));
      
      console.log('User logged out successfully');
      console.log('User after logout:', user);
      console.log('isAuthenticated after logout:', isAuthenticated);
      
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      throw error; // Re-throw to be caught by the calling function
    }
  };

  const updateProfile = async (profileData) => {
    try {
      console.log('Updating profile with data:', profileData);
      const response = await authApi.put('/users/update', profileData);
      const updatedUser = response.data;
      console.log('Profile updated successfully:', updatedUser);
      await storage.setItem('user_data', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } catch (error) {
      console.error('Profile update error:', error.response?.data?.detail || error.message);
      return { success: false, error: error.response?.data?.detail || 'Profile update failed' };
    }
  };

  const refreshUserData = async () => {
    try {
      console.log('Refreshing user data...');
      const response = await authApi.get('/users/me');
      const userData = response.data;
      console.log('User data refreshed:', userData);
      await storage.setItem('user_data', JSON.stringify(userData));
      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
      console.error('Refresh user data error:', error.response?.data?.detail || error.message);
      return { success: false, error: error.response?.data?.detail || 'Failed to refresh user data' };
    }
  };

  const uploadProfilePicture = async (imageUri) => {
    try {
      console.log('Starting profile picture upload...');
      console.log('Image URI:', imageUri);
      
      const formData = new FormData();
      
      // Handle different platforms
      if (Platform.OS === 'web') {
        // For web, convert data URL to blob and create File
        console.log('Processing for web platform...');
        const response = await fetch(imageUri);
        const blob = await response.blob();
        
        console.log('Blob type:', blob.type);
        console.log('Blob size:', blob.size);
        
        // Ensure the blob is actually an image
        if (!blob.type.startsWith('image/')) {
          throw new Error('Selected file is not an image');
        }
        
        const file = new File([blob], 'profile_pic.jpg', { 
          type: blob.type || 'image/jpeg',
          lastModified: Date.now()
        });
        
        console.log('File created:', file.name, file.type, file.size);
        formData.append('file', file);
      } else {
        // For React Native (mobile)
        console.log('Processing for mobile platform...');
        const file = {
          uri: imageUri,
          name: 'profile_pic.jpg',
          type: 'image/jpeg',
        };
        
        console.log('File object:', file);
        formData.append('file', file);
      }
      
      console.log('Sending request to backend...');
      const response = await authApi.post('/users/upload-profile-pic', formData);
      
      console.log('Upload successful:', response.data);
      
      const updatedUser = { ...user, profile_picture_url: response.data.profile_picture_url };
      await storage.setItem('user_data', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true, url: response.data.profile_picture_url };
    } catch (error) {
      console.error('Profile picture upload error:');
      console.error('Status:', error.response?.status);
      console.error('Data:', error.response?.data);
      console.error('Message:', error.message);
      return { success: false, error: error.response?.data?.detail || 'Profile picture upload failed' };
    }
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    refreshUserData,
    uploadProfilePicture,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};