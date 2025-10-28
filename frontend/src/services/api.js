import axios from "axios";

const api = axios.create({
    baseURL: (import.meta.env && import.meta.env.VITE_API_BASE_URL) || '/api',
    timeout: 10000, // 10 detik timeout
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    try {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch {
        // ignore in non-browser contexts
    }
    return config;
});

export default api;
