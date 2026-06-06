import { mockApiCall } from './axios';
import { mockStudents } from '../data/mockData';

// GET /api/recruiters/search
export const searchStudents = async (filters = {}) => {
  let filtered = [...mockStudents];
  if (filters.skills?.length) {
    filtered = filtered.filter(s => s.skills.some(sk => filters.skills.includes(sk)));
  }
  if (filters.search) {
    filtered = filtered.filter(s => s.name.toLowerCase().includes(filters.search.toLowerCase()));
  }
  return mockApiCall({ students: filtered, total: filtered.length }, 700);
};

// GET /api/recruiters/student/:id
export const getStudentProfile = async (studentId) => {
  const student = mockStudents.find(s => s.id === studentId) || mockStudents[0];
  return mockApiCall(student, 500);
};
