import axios from 'axios';
import { storage } from '../utils/storage';

// Configure your backend URL here
const BASE_URL = 'http://localhost:8000';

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
          const res = await axios.post(`${BASE_URL}/users/refresh-token`, {
            refresh_token: refreshToken,
          });
          const { access_token } = res.data;
          await storage.setItem('access_token', access_token);
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return api(originalRequest);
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

export const alumniService = {
  // Alumni Directory
  async getAlumni(filters = {}) {
    try {
      const response = await api.get('/api/alumni', { params: filters });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch alumni' };
    }
  },

  async getAlumnusProfile(alumnusId) {
    try {
      const response = await api.get(`/api/alumni/${alumnusId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch profile' };
    }
  },

  async sendConnectionRequest(alumnusId) {
    try {
      const response = await api.post(`/api/alumni/${alumnusId}/connect`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to send connection request' };
    }
  },

  async acceptConnectionRequest(requestId) {
    try {
      const response = await api.post(`/api/connections/${requestId}/accept`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to accept connection' };
    }
  },

  // Messaging
  async getChats() {
    try {
      const response = await api.get('/api/messages/chats');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch chats' };
    }
  },

  async getMessages(chatId) {
    try {
      const response = await api.get(`/api/messages/chats/${chatId}/messages`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch messages' };
    }
  },

  async sendMessage(chatId, content, type = 'text') {
    try {
      const response = await api.post(`/api/messages/chats/${chatId}/messages`, {
        content,
        type,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to send message' };
    }
  },

  async createGroup(name, description, members = []) {
    try {
      const response = await api.post('/api/messages/groups', {
        name,
        description,
        members,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to create group' };
    }
  },

  // Forums
  async getForums(category = 'all') {
    try {
      const response = await api.get('/api/forums', { params: { category } });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch forums' };
    }
  },

  async getForumPosts(forumId) {
    try {
      const response = await api.get(`/api/forums/${forumId}/posts`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch posts' };
    }
  },

  async createPost(forumId, title, content, tags = []) {
    try {
      const response = await api.post(`/api/forums/${forumId}/posts`, {
        title,
        content,
        tags,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to create post' };
    }
  },

  async joinForum(forumId) {
    try {
      const response = await api.post(`/api/forums/${forumId}/join`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to join forum' };
    }
  },

  async likePost(postId) {
    try {
      const response = await api.post(`/api/forums/posts/${postId}/like`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to like post' };
    }
  },

  // Job Board
  async getJobs(filters = {}) {
    try {
      const response = await api.get('/api/jobs', { params: filters });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch jobs' };
    }
  },

  async getJobDetails(jobId) {
    try {
      const response = await api.get(`/api/jobs/${jobId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch job details' };
    }
  },

  async applyToJob(jobId, coverLetter = '') {
    try {
      const response = await api.post(`/api/jobs/${jobId}/apply`, {
        cover_letter: coverLetter,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to apply to job' };
    }
  },

  async postJob(jobData) {
    try {
      const response = await api.post('/api/jobs', jobData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to post job' };
    }
  },

  // Donations
  async getDonationStats() {
    try {
      const response = await api.get('/api/donations/stats');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch donation stats' };
    }
  },

  async getCauses() {
    try {
      const response = await api.get('/api/donations/causes');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch causes' };
    }
  },

  async makeDonation(causeId, amount, message = '') {
    try {
      const response = await api.post('/api/donations', {
        cause_id: causeId,
        amount,
        message,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to make donation' };
    }
  },

  async getLeaderboard() {
    try {
      const response = await api.get('/api/donations/leaderboard');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch leaderboard' };
    }
  },

  // Newsfeed
  async getNewsfeed(filters = {}) {
    try {
      const response = await api.get('/api/newsfeed', { params: filters });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch newsfeed' };
    }
  },

  async createPost(content, image = null, tags = []) {
    try {
      const formData = new FormData();
      formData.append('content', content);
      if (image) {
        formData.append('image', {
          uri: image,
          type: 'image/jpeg',
          name: 'post_image.jpg',
        });
      }
      formData.append('tags', JSON.stringify(tags));

      const response = await api.post('/api/newsfeed/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to create post' };
    }
  },

  async likePost(postId) {
    try {
      const response = await api.post(`/api/newsfeed/posts/${postId}/like`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to like post' };
    }
  },

  async sharePost(postId) {
    try {
      const response = await api.post(`/api/newsfeed/posts/${postId}/share`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to share post' };
    }
  },

  // Mentorship
  async getMentors(filters = {}) {
    try {
      const response = await api.get('/api/mentorship/mentors', { params: filters });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch mentors' };
    }
  },

  async requestMentorship(mentorId, message) {
    try {
      const response = await api.post('/api/mentorship/requests', {
        mentor_id: mentorId,
        message,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to request mentorship' };
    }
  },

  async getMentorshipSessions() {
    try {
      const response = await api.get('/api/mentorship/sessions');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch sessions' };
    }
  },

  // Smart Recommendations
  async getRecommendations(type = 'all') {
    try {
      const response = await api.get('/api/recommendations', { params: { type } });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch recommendations' };
    }
  },

  // Notifications
  async getNotifications() {
    try {
      const response = await api.get('/api/notifications');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to fetch notifications' };
    }
  },

  async markNotificationAsRead(notificationId) {
    try {
      const response = await api.post(`/api/notifications/${notificationId}/read`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.detail || 'Failed to mark notification as read' };
    }
  },
};
