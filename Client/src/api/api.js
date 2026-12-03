
import axios from 'axios';

export const API_URL =
    import.meta.env.VITE_API_URL ||
    'https://myportfolio-backend-j3tu.onrender.com/api';

const api = axios.create({ baseURL: API_URL });

// Attach the JWT to every request automatically
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const errMsg = (err, fallback) =>
    err.response?.data?.message || fallback;

export default api;
