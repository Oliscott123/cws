import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (username, password) =>
    api.post('/auth/register', { username, password }),
  login: (username, password) =>
    api.post('/auth/login', { username, password }),
};

// Car APIs
export const carAPI = {
  create: (data) => api.post('/cars', data),
  getAll: () => api.get('/cars'),
  getByPlateNumber: (plateNumber) =>
    api.get(`/cars/${plateNumber}`),
  update: (plateNumber, data) =>
    api.put(`/cars/${plateNumber}`, data),
  delete: (plateNumber) =>
    api.delete(`/cars/${plateNumber}`),
};

// Package APIs
export const packageAPI = {
  create: (data) => api.post('/packages', data),
  getAll: () => api.get('/packages'),
  getById: (id) => api.get(`/packages/${id}`),
  update: (id, data) => api.put(`/packages/${id}`, data),
  delete: (id) => api.delete(`/packages/${id}`),
};

// Service Record APIs
export const serviceRecordAPI = {
  create: (data) =>
    api.post('/service-records', data),
  getAll: () => api.get('/service-records'),
  getById: (id) =>
    api.get(`/service-records/${id}`),
  update: (id, data) =>
    api.put(`/service-records/${id}`, data),
  delete: (id) =>
    api.delete(`/service-records/${id}`),
};

// Payment APIs
export const paymentAPI = {
  create: (data) => api.post('/payments', data),
  getAll: () => api.get('/payments'),
  getById: (id) => api.get(`/payments/${id}`),
  getByDate: (startDate, endDate) =>
    api.get('/payments/by-date', {
      params: { startDate, endDate },
    }),
  update: (id, data) =>
    api.put(`/payments/${id}`, data),
  delete: (id) => api.delete(`/payments/${id}`),
};

// Report APIs
export const reportAPI = {
  getDailyReport: (date) =>
    api.get('/reports/daily', { params: { date } }),
  getInvoice: (recordNumber) =>
    api.get(`/reports/invoice/${recordNumber}`),
};

export default api;
