// services/api.js
import axios from 'axios';

// Configure base URL - adjust for your setup
// Android emulator: http://10.0.2.2:8080
// iOS simulator: http://localhost:8080
// Real device: http://YOUR_COMPUTER_IP:8080
const API_BASE_URL = 'http://localhost:8080/swagger-ui/index.html#//api/v1/auth/register';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000, // 15 seconds timeout
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Auth API endpoints
export const authAPI = {
  // Register endpoint
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Check if email exists
  checkEmail: async (email) => {
    try {
      const response = await api.get(`/auth/check-email?email=${email}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export default api;