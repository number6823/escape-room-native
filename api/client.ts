import axios from 'axios';
import { tokenStorage } from '../utils/tokenStorage';
import { getBaseUrl } from './baseUrl';

export const apiClient = axios.create({
    baseURL: getBaseUrl(),
    timeout: 120000, // 무료 서버가 잠에서 깨는 시간까지 기다린다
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