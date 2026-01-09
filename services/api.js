import axios from 'axios';
import { getAccessToken, getRefreshToken, saveTokens, clearTokens } from './storageService';

const API_URL = 'http://localhost:5000'; // Change to your local IP if testing on physical device

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use(
    async (config) => {
        const token = await getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 403 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = await getRefreshToken();
                const response = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
                const { accessToken } = response.data;

                await saveTokens(accessToken, refreshToken); // Save new AT, keep old RT

                originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                await clearTokens();
                // Redirect to login or handle session expiry
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export default api;
