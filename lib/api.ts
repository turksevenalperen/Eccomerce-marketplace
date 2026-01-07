/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5170/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const authAPI = {
  register: (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    isSeller?: boolean;
  }) => api.post('/auth/register', data),
  
  login: (data: { email: string; password: string }) => 
    api.post('/auth/login', data),
};

// Products
export const productsAPI = {
  getAll: (page = 1, pageSize = 20) => 
    api.get('/products', { params: { page, pageSize } }),
  
  getById: (id: number) => api.get(`/products/${id}`),
  
  getBySlug: (slug: string) => api.get(`/products/slug/${slug}`),
  
  search: (query: string, page = 1) => 
    api.get('/products/search', { params: { q: query, page } }),
  
  create: (data: any) => api.post('/products', data),
  
  update: (id: number, data: any) => api.put(`/products/${id}`, data),
  
  delete: (id: number) => api.delete(`/products/${id}`),
};

// Cart
export const cartAPI = {
  get: () => api.get('/cart'),
  
  addItem: (productId: number, quantity = 1) => 
    api.post('/cart/items', { productId, quantity }),
  
  updateItem: (itemId: number, quantity: number) => 
    api.put(`/cart/items/${itemId}`, { quantity }),
  
  removeItem: (itemId: number) => api.delete(`/cart/items/${itemId}`),
  
  clear: () => api.delete('/cart'),
};

// Orders
export const ordersAPI = {
  create: (data: {
    shippingAddress: string;
    shippingCity: string;
    shippingZipCode: string;
    shippingCountry: string;
    customerPhone: string;
    paymentMethod: string;
  }) => api.post('/orders', data),
  
  getAll: () => api.get('/orders'),
  
  getById: (id: number) => api.get(`/orders/${id}`),
  
  cancel: (id: number) => api.post(`/orders/${id}/cancel`),
};

export default api;