import axios from 'axios';
import { Platform } from 'react-native';
import { tokenStorage } from '../utils/tokenStorage';

const getBaseUrl = () => {
    const envUrl = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8082';

    if (Platform.OS === 'android') {
        return envUrl.replace('localhost', '10.0.2.2');
    }
    return envUrl;
};

export const apiClient = axios.create({
    baseURL: getBaseUrl(),
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use(
    async (config) => {
        const token = await tokenStorage.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            console.warn('토큰이 만료되었거나 권한이 없습니다.');
            await tokenStorage.removeToken();
        }
        return Promise.reject(error);
    }
);