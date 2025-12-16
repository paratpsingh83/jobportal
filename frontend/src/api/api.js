import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (data) => api.post('/auth/api/v1/login', data),
  register: (data) => api.post('/auth/api/v1/register', data),
  logout: () => api.post('/auth/api/v1/logout'),
  forgotPassword: (email) => api.post(`/auth/api/v1/forgot-password?email=${email}`),
  resetPassword: (token, newPassword) => 
    api.post(`/auth/api/v1/reset-password?token=${token}&newPassword=${newPassword}`),
  refreshToken: (refreshToken) => 
    api.post('/auth/api/v1/refresh-token', null, {
      headers: { Authorization: refreshToken },
    }),
};

// Job APIs
export const jobAPI = {
  getAll: () => api.get('/jobs/api/v1'),
  getById: (id) => api.get(`/jobs/api/v1/${id}`),
  create: (data) => api.post('/jobs/api/v1/create', data),
  update: (id, data) => api.put(`/jobs/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/jobs/api/v1/delete/${id}`),
  search: (params) => api.get('/jobs/api/v1/search', { params }),
  updateStatus: (id, status) => api.put(`/jobs/api/v1/${id}/status?status=${status}`),
  getJobApplications: (id) => api.get(`/jobs/api/v1/${id}/applications`),
};

// Application APIs
export const applicationAPI = {
  getAll: () => api.get('/applications/api/v1'),
  getById: (id) => api.get(`/applications/api/v1/${id}`),
  create: (data) => api.post('/applications/api/v1/create', data),
  update: (id, data) => api.put(`/applications/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/applications/api/v1/delete/${id}`),
  updateStatus: (id, data) => api.put(`/applications/api/v1/${id}/status`, data),
  getByJobId: (jobId) => api.get(`/applications/api/v1/job/${jobId}`),
  getByUserId: (userId) => api.get(`/applications/api/v1/user/${userId}`),
};

// Company APIs
export const companyAPI = {
  getAll: () => api.get('/companies/api/v1'),
  getById: (id) => api.get(`/companies/api/v1/${id}`),
  create: (data) => api.post('/companies/api/v1/create', data),
  update: (id, data) => api.put(`/companies/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/companies/api/v1/delete/${id}`),
  getCompanyJobs: (id) => api.get(`/companies/api/v1/${id}/jobs`),
};

// Interview APIs
export const interviewAPI = {
  getAll: () => api.get('/interviews/api/v1'),
  getById: (id) => api.get(`/interviews/api/v1/${id}`),
  create: (data) => api.post('/interviews/api/v1/create', data),
  update: (id, data) => api.put(`/interviews/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/interviews/api/v1/delete/${id}`),
  updateStatus: (id, data) => api.put(`/interviews/api/v1/${id}/status`, data),
  getByApplicationId: (applicationId) => api.get(`/interviews/api/v1/application/${applicationId}`),
};

// Placement APIs
export const placementAPI = {
  getAll: () => api.get('/placements/api/v1'),
  getById: (id) => api.get(`/placements/api/v1/${id}`),
  create: (data) => api.post('/placements/api/v1/create', data),
  update: (id, data) => api.put(`/placements/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/placements/api/v1/delete/${id}`),
  updateStatus: (id, status) => api.put(`/placements/api/v1/${id}/status?status=${status}`),
  getOverview: () => api.get('/placements/api/v1/overview'),
  getStats: () => api.get('/placements/api/v1/stats'),
};

// User APIs
export const userAPI = {
  getAll: () => api.get('/users/api/v1'),
  getById: (id) => api.get(`/users/api/v1/${id}`),
  create: (data) => api.post('/users/api/v1/create', data),
  update: (id, data) => api.put(`/users/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/users/api/v1/delete/${id}`),
  getProfile: (id) => api.get(`/users/api/v1/profile/${id}`),
  getConsultantCount: () => api.get('/users/api/v1/count/consultants'),
};

// Dashboard APIs
export const dashboardAPI = {
  getOverview: () => api.get('/api/v1/dashboard/overview'),
  getPlacementStats: () => api.get('/api/v1/dashboard/placement-stats'),
  getTimesheetStatus: () => api.get('/api/v1/dashboard/timesheet-status'),
  getInvoiceStatus: () => api.get('/api/v1/dashboard/invoice-status'),
  getActiveConsultants: () => api.get('/api/v1/dashboard/active-consultants'),
  getRevenueMetrics: () => api.get('/api/v1/dashboard/revenue-metrics'),
  getPlacementTrends: () => api.get('/api/v1/dashboard/placement-trends'),
  getPerformanceMetrics: () => api.get('/api/v1/dashboard/performance-metrics'),
  getSummary: () => api.get('/api/v1/dashboard/summary'),
};

// Admin APIs
export const adminAPI = {
  getAuditLogs: () => api.get('/admin/api/v1/audit-logs'),
  getSystemHealth: () => api.get('/admin/api/v1/system-health'),
  getUserActivity: () => api.get('/admin/api/v1/user-activity'),
  createBackup: () => api.post('/admin/api/v1/backup'),
};

// Document APIs
export const documentAPI = {
  getAll: () => api.get('/documents/api/v1'),
  getById: (id) => api.get(`/documents/api/v1/${id}`),
  upload: (file, userId, documentType) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', userId);
    formData.append('documentType', documentType);
    return api.post('/documents/api/v1/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  delete: (id) => api.delete(`/documents/api/v1/delete/${id}`),
  getByUserId: (userId) => api.get(`/documents/api/v1/user/${userId}`),
  verifyDocument: (id) => api.put(`/documents/api/v1/${id}/verify`),
};

// Invoice APIs
export const invoiceAPI = {
  getAll: () => api.get('/invoices/api/v1'),
  getById: (id) => api.get(`/invoices/api/v1/${id}`),
  create: (data) => api.post('/invoices/api/v1/create', data),
  update: (id, data) => api.put(`/invoices/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/invoices/api/v1/delete/${id}`),
  updateStatus: (id, data) => api.put(`/invoices/api/v1/${id}/status`, data),
  getByPlacementId: (placementId) => api.get(`/invoices/api/v1/placement/${placementId}`),
  getByStatus: (status) => api.get(`/invoices/api/v1/status/${status}`),
  generateInvoice: (placementId, period) => 
    api.post(`/invoices/api/v1/generate?placementId=${placementId}&period=${period}`),
};

// Payment APIs
export const paymentAPI = {
  getAll: () => api.get('/payments/api/v1'),
  getById: (id) => api.get(`/payments/api/v1/${id}`),
  create: (data) => api.post('/payments/api/v1/create', data),
  update: (id, data) => api.put(`/payments/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/payments/api/v1/delete/${id}`),
  getByInvoiceId: (invoiceId) => api.get(`/payments/api/v1/invoice/${invoiceId}`),
  getPaymentStats: () => api.get('/payments/api/v1/stats'),
};

// Notification APIs
export const notificationAPI = {
  getAll: () => api.get('/notifications/api/v1'),
  getById: (id) => api.get(`/notifications/api/v1/${id}`),
  getUnread: () => api.get('/notifications/api/v1/unread'),
  markAsRead: (id) => api.put(`/notifications/api/v1/${id}/read`),
  markAllAsRead: () => api.put('/notifications/api/v1/read-all'),
  delete: (id) => api.delete(`/notifications/api/v1/delete/${id}`),
};

// Skill APIs
export const skillAPI = {
  getAll: () => api.get('/skills/api/v1'),
  getById: (id) => api.get(`/skills/api/v1/${id}`),
  create: (data) => api.post('/skills/api/v1/create', data),
  update: (id, data) => api.put(`/skills/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/skills/api/v1/delete/${id}`),
  getCategories: () => api.get('/skills/api/v1/categories'),
};

// Timesheet APIs
export const timesheetAPI = {
  getAll: () => api.get('/timesheets/api/v1'),
  getById: (id) => api.get(`/timesheets/api/v1/${id}`),
  create: (data) => api.post('/timesheets/api/v1/create', data),
  update: (id, data) => api.put(`/timesheets/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/timesheets/api/v1/delete/${id}`),
  updateStatus: (id, data) => api.put(`/timesheets/api/v1/${id}/status`, data),
  getByUserId: (userId) => api.get(`/timesheets/api/v1/user/${userId}`),
  getByPlacementId: (placementId) => api.get(`/timesheets/api/v1/placement/${placementId}`),
  addEntry: (id, data) => api.post(`/timesheets/api/v1/${id}/entries`, data),
};

// UserSkill APIs
export const userSkillAPI = {
  getAll: () => api.get('/user-skills/api/v1'),
  getById: (id) => api.get(`/user-skills/api/v1/${id}`),
  create: (data) => api.post('/user-skills/api/v1/create', data),
  update: (id, data) => api.put(`/user-skills/api/v1/update/${id}`, data),
  delete: (id) => api.delete(`/user-skills/api/v1/delete/${id}`),
  getByUserId: (userId) => api.get(`/user-skills/api/v1/user/${userId}`),
};

export default api;