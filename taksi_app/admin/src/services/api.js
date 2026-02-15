import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminName');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authService = {
  login: (email, password) => 
    api.post('/auth/admin-login', { email, password }),
  logout: () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminName');
  },
};

// Dashboard endpoints
export const dashboardService = {
  getStats: () => 
    api.get('/admin/stats'),
  getRecentRides: (limit = 10) => 
    api.get(`/admin/rides/recent?limit=${limit}`),
  getActiveDrivers: () => 
    api.get('/admin/drivers/active'),
};

// Driver endpoints
export const driverService = {
  getList: (page = 1, limit = 20) => 
    api.get(`/admin/drivers?page=${page}&limit=${limit}`),
  getById: (id) => 
    api.get(`/admin/drivers/${id}`),
  blockDriver: (id) => 
    api.post(`/admin/drivers/${id}/block`),
  unblockDriver: (id) => 
    api.post(`/admin/drivers/${id}/unblock`),
  getEarnings: (driverId) => 
    api.get(`/admin/drivers/${driverId}/earnings`),
};

// Ride endpoints
export const rideService = {
  getList: (page = 1, limit = 20, status = null) => {
    let url = `/admin/rides?page=${page}&limit=${limit}`;
    if (status) url += `&status=${status}`;
    return api.get(url);
  },
  getById: (id) => 
    api.get(`/admin/rides/${id}`),
  cancelRide: (id, reason) => 
    api.post(`/admin/rides/${id}/cancel`, { reason }),
};

// Earnings endpoints
export const earningsService = {
  getReport: (startDate, endDate, driverId = null) => {
    let url = `/admin/earnings?startDate=${startDate}&endDate=${endDate}`;
    if (driverId) url += `&driverId=${driverId}`;
    return api.get(url);
  },
  getDailyEarnings: () => 
    api.get('/admin/earnings/daily'),
  getTotalEarnings: () => 
    api.get('/admin/earnings/total'),
};

// Settings endpoints
export const settingsService = {
  getSettings: () => 
    api.get('/admin/settings'),
  updateSettings: (settings) => 
    api.put('/admin/settings', settings),
};

export default api;
