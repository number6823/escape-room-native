import { apiClient } from './client';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
}

// 백엔드 CreateUserRequest DTO와 완전 동일하게 매핑
export interface SignupRequest {
    email: string;
    password: string;
    nickname: string;
}

export interface SignupResponse {
    id?: number;
    email?: string;
    message?: string;
}

export const authApi = {
    login: async (data: LoginRequest): Promise<LoginResponse> => {
        const response = await apiClient.post<LoginResponse>('/users/login', data);
        return response.data;
    },

    signup: async (data: SignupRequest): Promise<SignupResponse> => {
        const response = await apiClient.post<SignupResponse>('/users/create', data);
        return response.data;
    },
};