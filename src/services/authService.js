import axios from 'axios';
import { storage } from '../utils/storage';

// Configure your backend URL here
const BASE_URL = 'http://192.168.5.113:8000'; // Your FastAPI backend URL

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(async (config) => {
  const token = await storage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = await storage.getItem('refresh_token');
        if (refreshToken) {
          // For now, just clear tokens and redirect to login
          // TODO: Implement refresh token endpoint in backend
          await storage.removeItem('access_token');
          await storage.removeItem('refresh_token');
          await storage.removeItem('user_data');
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        await storage.removeItem('access_token');
        await storage.removeItem('refresh_token');
        await storage.removeItem('user_data');
      }
    }
    
    return Promise.reject(error);
  }
);

export const authService = {
  // Login with OAuth2 form data
  async login(email, password) {
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);
    
    const response = await api.post('/users/login', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  // Register new user
  async register(userData) {
    const response = await api.post('/users/register', userData);
    return response.data;
  },

  // Get current user
  async getCurrentUser() {
    const response = await api.get('/users/me');
    return response.data;
  },

  // Update user profile
  async updateProfile(profileData) {
    const response = await api.put('/users/update', profileData);
    return response.data;
  },

  // Upload profile picture
  async uploadProfilePicture(imageUri) {
    const formData = new FormData();
    formData.append('file', {
      uri: imageUri,
      type: 'image/jpeg',
      name: 'profile.jpg',
    });

    const response = await api.post('/users/upload-profile-pic', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  // Refresh access token (TODO: Implement in backend)
  async refreshToken(refreshToken) {
    // This will be implemented when backend refresh endpoint is added
    throw new Error('Refresh token endpoint not implemented in backend yet');
  },
};
