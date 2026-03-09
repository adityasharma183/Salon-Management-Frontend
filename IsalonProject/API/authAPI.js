import axios from 'axios';

// Use localhost for web, 10.0.2.2 for Android emulator
const BASE_URL = 'http://localhost:8080/api/v1/auth';

// ---------------- LOGIN ----------------
export const loginUserApi = async (email, password) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/login`,
      {
        email: email.trim().toLowerCase(),
        password,
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('Login API error:', error.response?.data || error.message);
    throw error;
  }
};

// ---------------- REGISTER ----------------
export const registerUserApi = async (userData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/register`,
      userData,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('Register API error:', error.response?.data || error.message);
    throw error;
  }
};