import { mockApiCall } from './axios';
import { mockProfile } from '../data/mockData';

// GET /api/profile
export const getProfile = async () => {
  return mockApiCall(mockProfile, 600);
};

// PUT /api/profile
export const updateProfile = async (profileData) => {
  return mockApiCall({
    message: 'Profile updated successfully!',
    profile: { ...mockProfile, ...profileData },
  }, 800);
};
