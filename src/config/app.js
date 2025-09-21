// App Configuration
export const APP_CONFIG = {
  // App Information
  APP_NAME: 'Alumni Management',
  APP_VERSION: '1.0.0',
  APP_DESCRIPTION: 'A beautiful alumni management application',
  
  // Backend Configuration
  API_BASE_URL: 'http://192.168.5.113:8000',
  API_TIMEOUT: 10000,
  
  // Authentication
  TOKEN_STORAGE_KEY: 'access_token',
  REFRESH_TOKEN_STORAGE_KEY: 'refresh_token',
  USER_DATA_STORAGE_KEY: 'user_data',
  
  // UI Configuration
  ANIMATION_DURATION: 1000,
  DEBOUNCE_DELAY: 300,
  
  // Image Configuration
  PROFILE_IMAGE_SIZE: 120,
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  
  // Pagination
  DEFAULT_PAGE_SIZE: 10,
  
  // Feature Flags
  FEATURES: {
    ENABLE_NOTIFICATIONS: true,
    ENABLE_IMAGE_UPLOAD: true,
    ENABLE_OFFLINE_MODE: false,
    ENABLE_ANALYTICS: false,
  },
  
  // Colors
  COLORS: {
    PRIMARY: '#6366f1',
    SECONDARY: '#8b5cf6',
    SUCCESS: '#10b981',
    WARNING: '#f59e0b',
    ERROR: '#ef4444',
    INFO: '#3b82f6',
    LIGHT: '#f8fafc',
    DARK: '#1e293b',
  },
  
  // Fonts
  FONTS: {
    REGULAR: 'Inter-Regular',
    MEDIUM: 'Inter-Medium',
    SEMIBOLD: 'Inter-SemiBold',
    BOLD: 'Inter-Bold',
  },
};

// Environment Configuration
export const ENV_CONFIG = {
  DEVELOPMENT: {
    API_BASE_URL: 'http://192.168.5.113:8000',
    DEBUG: true,
    LOG_LEVEL: 'debug',
  },
  PRODUCTION: {
    API_BASE_URL: 'https://your-production-api.com',
    DEBUG: false,
    LOG_LEVEL: 'error',
  },
};

// Get current environment
export const getCurrentEnv = () => {
  return __DEV__ ? 'DEVELOPMENT' : 'PRODUCTION';
};

// Get current configuration
export const getConfig = () => {
  const env = getCurrentEnv();
  return {
    ...APP_CONFIG,
    ...ENV_CONFIG[env],
  };
};
