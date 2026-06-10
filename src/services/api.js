import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // La URL que definan para el backend
});

// Adjuntar token si existe en el almacenamiento local
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;