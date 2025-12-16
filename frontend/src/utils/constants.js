export const API_BASE_URL = 'http://localhost:8080';

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  JOBS: '/jobs',
  APPLICATIONS: '/applications',
  COMPANIES: '/companies',
  INTERVIEWS: '/interviews',
  PLACEMENTS: '/placements',
  USERS: '/users',
  PROFILE: '/profile',
  ADMIN: '/admin',
  DOCUMENTS: '/documents',
  INVOICES: '/invoices',
  PAYMENTS: '/payments',
  NOTIFICATIONS: '/notifications',
  SKILLS: '/skills',
  TIMESHEETS: '/timesheets',
  USER_SKILLS: '/user-skills',
};

export const JOB_STATUS = {
  OPEN: 'OPEN',
  CLOSED: 'CLOSED',
  DRAFT: 'DRAFT',
};

export const APPLICATION_STATUS = {
  PENDING: 'PENDING',
  REVIEWED: 'REVIEWED',
  SHORTLISTED: 'SHORTLISTED',
  REJECTED: 'REJECTED',
  ACCEPTED: 'ACCEPTED',
};