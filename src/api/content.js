import { mockApiCall } from './axios';
import { mockNotes, mockVideos, mockCodingTutorials, mockCategories } from '../data/mockData';

// GET /api/content/list
export const getContentList = async (type = 'notes', filters = {}) => {
  const dataMap = { notes: mockNotes, videos: mockVideos, tutorials: mockCodingTutorials };
  return mockApiCall({
    content: dataMap[type] || mockNotes,
    total: (dataMap[type] || mockNotes).length,
    page: 1,
  }, 700);
};

// POST /api/content/upload
export const uploadContent = async (contentData) => {
  // In production: return api.post('/content/upload', contentData);
  return mockApiCall({
    message: 'Content uploaded successfully!',
    contentId: 'cnt_new_' + Date.now(),
  }, 1200);
};

// GET /api/content/categories
export const getCategories = async () => {
  return mockApiCall(mockCategories, 300);
};
