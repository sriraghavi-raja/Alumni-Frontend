// Cross-platform storage utility
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Check if we're running on web
const isWeb = Platform.OS === 'web';

// Web storage fallback
const webStorage = {
  async getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error('Error getting item from localStorage:', error);
      return null;
    }
  },
  
  async setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('Error setting item in localStorage:', error);
    }
  },
  
  async removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing item from localStorage:', error);
    }
  }
};

// Cross-platform storage functions
export const storage = {
  async getItem(key) {
    if (isWeb) {
      return await webStorage.getItem(key);
    } else {
      try {
        return await SecureStore.getItemAsync(key);
      } catch (error) {
        console.error('Error getting item from SecureStore:', error);
        return null;
      }
    }
  },
  
  async setItem(key, value) {
    if (isWeb) {
      await webStorage.setItem(key, value);
    } else {
      try {
        await SecureStore.setItemAsync(key, value);
      } catch (error) {
        console.error('Error setting item in SecureStore:', error);
      }
    }
  },
  
  async removeItem(key) {
    if (isWeb) {
      await webStorage.removeItem(key);
    } else {
      try {
        await SecureStore.deleteItemAsync(key);
      } catch (error) {
        console.error('Error removing item from SecureStore:', error);
      }
    }
  }
};
