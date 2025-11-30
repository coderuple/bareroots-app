import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../lib/api-client';

// Set to true for development/demo mode (no real backend needed)
const DEV_MODE = true;

interface User {
    id: string;
    email: string;
    roles: string[];
    revenueCatAppUserId: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;

    // Actions
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    loadAuth: () => Promise<void>;
    setUser: (user: User) => void;
}

// Mock user for development
const createMockUser = (email: string): User => ({
    id: 'dev-user-123',
    email,
    roles: ['user'],
    revenueCatAppUserId: 'rc_dev_user_123',
});

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isLoading: true,
    isAuthenticated: false,

    login: async (email: string, password: string) => {
        // DEV MODE: Skip API call and use mock data
        if (DEV_MODE) {
            const mockUser = createMockUser(email);
            const mockToken = 'dev-token-' + Date.now();

            await AsyncStorage.setItem('auth_token', mockToken);
            await AsyncStorage.setItem('user', JSON.stringify(mockUser));

            set({
                token: mockToken,
                user: mockUser,
                isAuthenticated: true,
            });
            return;
        }

        try {
            const response = await apiClient.post('/auth/login', { email, password });
            const { access_token, user } = response.data;

            await AsyncStorage.setItem('auth_token', access_token);
            await AsyncStorage.setItem('user', JSON.stringify(user));

            set({
                token: access_token,
                user,
                isAuthenticated: true,
            });
        } catch (error) {
            throw error;
        }
    },

    register: async (email: string, password: string) => {
        // DEV MODE: Skip API call and use mock data
        if (DEV_MODE) {
            const mockUser = createMockUser(email);
            const mockToken = 'dev-token-' + Date.now();

            await AsyncStorage.setItem('auth_token', mockToken);
            await AsyncStorage.setItem('user', JSON.stringify(mockUser));

            set({
                token: mockToken,
                user: mockUser,
                isAuthenticated: true,
            });
            return;
        }

        try {
            const response = await apiClient.post('/auth/register', { email, password });
            const { access_token, user } = response.data;

            await AsyncStorage.setItem('auth_token', access_token);
            await AsyncStorage.setItem('user', JSON.stringify(user));

            set({
                token: access_token,
                user,
                isAuthenticated: true,
            });
        } catch (error) {
            throw error;
        }
    },

    logout: async () => {
        await AsyncStorage.removeItem('auth_token');
        await AsyncStorage.removeItem('user');

        set({
            user: null,
            token: null,
            isAuthenticated: false,
        });
    },

    loadAuth: async () => {
        try {
            console.log('loadAuth: Starting...');
            const token = await AsyncStorage.getItem('auth_token');
            const userStr = await AsyncStorage.getItem('user');
            console.log('loadAuth: Retrieved from storage', { hasToken: !!token, hasUser: !!userStr });

            if (token && userStr) {
                try {
                    const user = JSON.parse(userStr);
                    set({
                        token,
                        user,
                        isAuthenticated: true,
                        isLoading: false,
                    });
                    console.log('loadAuth: Auth restored successfully');
                } catch (parseError) {
                    console.error('loadAuth: Failed to parse user data', parseError);
                    set({ isLoading: false });
                }
            } else {
                set({ isLoading: false });
                console.log('loadAuth: No stored auth found');
            }
        } catch (error) {
            console.error('loadAuth: Error loading auth', error);
            set({ isLoading: false });
        }
    },

    setUser: (user: User) => set({ user }),
}));
