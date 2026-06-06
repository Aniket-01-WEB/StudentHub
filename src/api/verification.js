import { mockApiCall } from './axios';
import { mockVerification } from '../data/mockData';

// POST /api/verification/upload
export const uploadVerification = async (formData) => {
  // In production: return api.post('/verification/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return mockApiCall({
    message: 'Documents uploaded successfully. Verification pending.',
    status: 'pending',
  }, 1500);
};

// GET /api/verification/status
export const getVerificationStatus = async () => {
  // In production: return api.get('/verification/status');
  return mockApiCall(mockVerification, 600);
};
