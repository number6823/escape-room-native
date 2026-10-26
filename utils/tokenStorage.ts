import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'ACCESS_TOKEN';

export const tokenStorage = {
    async saveToken(token: string): Promise<void> {
        try {
            if (Platform.OS === 'web') {
                localStorage.setItem(TOKEN_KEY, token);
            } else {
                await SecureStore.setItemAsync(TOKEN_KEY, token);
            }
        } catch (error) {
            console.error('토큰 저장 실패:', error);
        }
    },

    async getToken(): Promise<string | null> {
        try {
            if (Platform.OS === 'web') {
                return localStorage.getItem(TOKEN_KEY);
            } else {
                return await SecureStore.getItemAsync(TOKEN_KEY);
            }
        } catch (error) {
            console.error('토큰 조회 실패:', error);
            return null;
        }
    },

    async removeToken(): Promise<void> {
        try {
            if (Platform.OS === 'web') {
                localStorage.removeItem(TOKEN_KEY);
            } else {
                await SecureStore.deleteItemAsync(TOKEN_KEY);
            }
        } catch (error) {
            console.error('토큰 삭제 실패:', error);
        }
    },
};