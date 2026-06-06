import { mockApiCall } from './axios';
import { mockUser } from '../data/mockData';

// POST /api/auth/login
export const loginUser = async (credentials) => {
  // In production: return api.post('/auth/login', credentials);
  return mockApiCall({
    user: mockUser,
    token: 'mock_jwt_token_12345',
  }, 1000);
};

// POST /api/auth/register
export const registerUser = async (userData) => {
  // In production: return api.post('/auth/register', userData);
  return mockApiCall({
    user: { ...mockUser, ...userData, id: 'usr_new', verified: false },
    token: 'mock_jwt_token_67890',
  }, 1200);
};

// POST /api/auth/forgot-password
export const forgotPassword = async (email) => {
  // In production: return api.post('/auth/forgot-password', { email });
  return mockApiCall({
    message: 'Password reset link sent to your email.',
    success: true,
  }, 800);
};
