import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  res => res,
  err => {
    const message = err.response?.data?.message || 'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export const applicationService = {
  getAll: (status) => api.get('/applications', { params: status ? { status } : {} }),
  getById: (id) => api.get(`/applications/${id}`),
  create: (data) => api.post('/applications', data),
  update: (id, data) => api.put(`/applications/${id}`, data),
  delete: (id) => api.delete(`/applications/${id}`),
  analyze: (id) => api.post(`/applications/${id}/analyze`),
  quickAnalyze: (data) => api.post('/applications/analyze', data),
  getStats: () => api.get('/applications/stats'),
};
