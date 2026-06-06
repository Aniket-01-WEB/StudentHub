import { mockApiCall } from './axios';
import { mockStudyGroups, mockGroupMessages } from '../data/mockData';

// GET /api/groups/list
export const getGroups = async (search = '') => {
  const filtered = search
    ? mockStudyGroups.filter(g => g.name.toLowerCase().includes(search.toLowerCase()))
    : mockStudyGroups;
  return mockApiCall({ groups: filtered, total: filtered.length }, 600);
};

// POST /api/groups/create
export const createGroup = async (groupData) => {
  return mockApiCall({
    message: 'Group created successfully!',
    group: { id: 'sg_new', ...groupData, members: 1, isJoined: true },
  }, 800);
};

// POST /api/groups/join
export const joinGroup = async (groupId) => {
  return mockApiCall({ message: 'Joined group successfully!', success: true }, 500);
};

// GET /api/groups/:id
export const getGroupDetails = async (groupId) => {
  const group = mockStudyGroups.find(g => g.id === groupId) || mockStudyGroups[0];
  return mockApiCall({ group, messages: mockGroupMessages }, 600);
};
