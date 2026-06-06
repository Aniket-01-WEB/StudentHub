import { mockApiCall } from './axios';
import { mockProjects } from '../data/mockData';

// GET /api/projects
export const getProjects = async (filters = {}) => {
  let filtered = [...mockProjects];
  if (filters.level) filtered = filtered.filter(p => p.level === filters.level);
  if (filters.search) filtered = filtered.filter(p => p.title.toLowerCase().includes(filters.search.toLowerCase()));
  return mockApiCall({ projects: filtered, total: filtered.length }, 700);
};

// GET /api/projects/:id
export const getProjectDetail = async (projectId) => {
  const project = mockProjects.find(p => p.id === projectId) || mockProjects[0];
  return mockApiCall({
    ...project,
    deliverables: ['Complete source code', 'Documentation', 'Deployment guide', 'Testing report'],
    timeline: [
      { phase: 'Planning & Design', duration: '3 days' },
      { phase: 'Development', duration: '10 days' },
      { phase: 'Testing & QA', duration: '3 days' },
      { phase: 'Deployment', duration: '2 days' },
    ],
    companyInfo: {
      name: project.company,
      description: 'A fast-growing tech startup focused on innovative solutions.',
      employees: '10-50',
      location: 'Bangalore, India',
      website: 'https://example.com',
    },
  }, 600);
};

// POST /api/projects/apply
export const applyToProject = async (projectId, applicationData) => {
  return mockApiCall({
    message: 'Application submitted successfully!',
    applicationId: 'app_' + Date.now(),
  }, 1000);
};
