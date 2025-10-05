import axios from 'axios';

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: BASE,
  timeout: 15000,
});

// attach token
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
}, err => Promise.reject(err));

// helper to parse errors
export function parseApiError(err) {
  if (!err) return { message: 'Unknown error' };
  if (err.response && err.response.data) return err.response.data;
  return { message: err.message || String(err) };
}

export default api;
