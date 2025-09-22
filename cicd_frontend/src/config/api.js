const API_BASE_URL = "http://localhost:8081/api";

export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  
  // Categories endpoints
  CATEGORIES: `${API_BASE_URL}/categories`,
  
  // Posts endpoints
  POSTS: `${API_BASE_URL}/posts`,
  TRENDING_POSTS: `${API_BASE_URL}/posts/trending`,
  POSTS_BY_CATEGORY: (categoryId) => `${API_BASE_URL}/posts/category/${categoryId}`,
  POST_BY_ID: (postId) => `${API_BASE_URL}/posts/${postId}`,
  POST_REPLIES: (postId) => `${API_BASE_URL}/posts/${postId}/replies`,
  
  // Users endpoints
  USER_TOPICS: (userId) => `${API_BASE_URL}/users/${userId}/topics`,
};

export default API_BASE_URL;
