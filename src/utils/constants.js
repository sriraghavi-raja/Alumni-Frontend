// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://192.168.5.113:8000',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

// Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// Animation Durations
export const ANIMATION_DURATION = {
  FAST: 300,
  NORMAL: 500,
  SLOW: 1000,
  VERY_SLOW: 1500,
};

// Screen Names
export const SCREEN_NAMES = {
  LOGIN: 'Login',
  REGISTER: 'Register',
  HOME: 'Home',
  EVENTS: 'Events',
  NOTIFICATIONS: 'Notifications',
  PROFILE: 'Profile',
};

// Tab Names
export const TAB_NAMES = {
  HOME: 'Home',
  EVENTS: 'Events',
  NOTIFICATIONS: 'Notifications',
  PROFILE: 'Profile',
};

// Event Categories
export const EVENT_CATEGORIES = [
  { id: 'all', name: 'All Events', icon: 'grid-outline' },
  { id: 'networking', name: 'Networking', icon: 'people-outline' },
  { id: 'tech', name: 'Tech', icon: 'laptop-outline' },
  { id: 'career', name: 'Career', icon: 'briefcase-outline' },
  { id: 'mentorship', name: 'Mentorship', icon: 'school-outline' },
];

// Notification Types
export const NOTIFICATION_TYPES = [
  { id: 'all', name: 'All' },
  { id: 'unread', name: 'Unread' },
  { id: 'read', name: 'Read' },
];

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  ALUMNI: 'alumni',
  STUDENT: 'student',
};

// Profile Fields
export const PROFILE_FIELDS = {
  BIO: 'bio',
  SKILLS: 'skills',
  INTERESTS: 'interests',
  CURRENT_POSITION: 'current_position',
  COMPANY: 'company',
  PROFILE_PICTURE: 'profile_picture_url',
};

// Validation Rules
export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  BIO_MAX_LENGTH: 500,
  SKILL_MAX_LENGTH: 50,
  INTEREST_MAX_LENGTH: 50,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 50,
};

// Image Configuration
export const IMAGE_CONFIG = {
  PROFILE_PICTURE_SIZE: 120,
  THUMBNAIL_SIZE: 60,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  EMAIL_ALREADY_EXISTS: 'Email already registered.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UPLOAD_ERROR: 'Failed to upload image. Please try again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Welcome back!',
  REGISTER_SUCCESS: 'Account created successfully!',
  PROFILE_UPDATE_SUCCESS: 'Profile updated successfully!',
  IMAGE_UPLOAD_SUCCESS: 'Image uploaded successfully!',
  EVENT_REGISTER_SUCCESS: 'Successfully registered for event!',
};
