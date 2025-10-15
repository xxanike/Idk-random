import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance
const api = axios.create({
  baseURL: API,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  verify: () => api.get('/auth/verify'),
};

// User APIs
export const userAPI = {
  search: (query) => api.get(`/users/search?q=${query}`),
  getSuggestions: () => api.get('/users/suggestions'),
  getUser: (userId) => api.get(`/users/${userId}`),
  updateUser: (userId, data) => api.put(`/users/${userId}`, data),
  follow: (userId) => api.post(`/users/${userId}/follow`),
  unfollow: (userId) => api.delete(`/users/${userId}/follow`),
};

// Post APIs
export const postAPI = {
  getFeed: (page = 1, limit = 10) => api.get(`/posts/feed?page=${page}&limit=${limit}`),
  createPost: (data) => api.post('/posts', data),
  getUserPosts: (userId) => api.get(`/users/${userId}/posts`),
  likePost: (postId) => api.post(`/posts/${postId}/like`),
  unlikePost: (postId) => api.delete(`/posts/${postId}/like`),
  savePost: (postId) => api.post(`/posts/${postId}/save`),
  unsavePost: (postId) => api.delete(`/posts/${postId}/save`),
  getExplore: (page = 1, limit = 20) => api.get(`/posts/explore?page=${page}&limit=${limit}`),
};

// Comment APIs
export const commentAPI = {
  getComments: (postId) => api.get(`/posts/${postId}/comments`),
  createComment: (postId, text) => api.post(`/posts/${postId}/comments`, { text }),
};

// Message APIs
export const messageAPI = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (userId) => api.get(`/messages/conversations/${userId}`),
  sendMessage: (data) => api.post('/messages', data),
};

// Notification APIs
export const notificationAPI = {
  getNotifications: () => api.get('/notifications'),
};

// Reels APIs
export const reelAPI = {
  getReels: (page = 1, limit = 10) => api.get(`/reels?page=${page}&limit=${limit}`),
  createReel: (data) => api.post('/reels', data),
  likeReel: (reelId) => api.post(`/reels/${reelId}/like`),
  unlikeReel: (reelId) => api.delete(`/reels/${reelId}/like`),
  viewReel: (reelId) => api.post(`/reels/${reelId}/view`),
};

// Stories APIs
export const storyAPI = {
  getStories: () => api.get('/stories'),
  createStory: (data) => api.post('/stories', data),
  getUserStories: (userId) => api.get(`/stories/${userId}`),
};

// Admin APIs
export const adminAPI = {
  login: (data) => api.post('/admin/login', data),
  getAllUsers: () => api.get('/admin/users'),
  verifyUser: (data) => api.post('/admin/verify-user', data),
};

export default api;