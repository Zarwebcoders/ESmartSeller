import axios from 'axios';

// Create a configured axios instance
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://e-smart-seller-backend.vercel.app/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to inject the token
api.interceptors.request.use(
    (config) => {
        // Only run on client-side to avoid build errors
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Optional: Redirect to login or clear token if 401
            if (typeof window !== 'undefined') {
                // localStorage.removeItem('token');
                // localStorage.removeItem('userInfo');
                // window.location.href = '/login'; 
            }
        }
        return Promise.reject(error);
    }
);

export default api;
