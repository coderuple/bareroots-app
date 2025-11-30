import React, { createContext, useState, useContext, useEffect } from 'react';
import api, { setAuthToken } from '../services/api';
import * as SecureStore from 'expo-secure-store'; // Need to install this

interface AuthContextType {
    user: any;
    token: string | null;
    login: (token: string, user: any) => Promise<void>;
    logout: () => Promise<void>;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    token: null,
    login: async () => { },
    logout: async () => { },
    isLoading: true,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Restore token from storage
        const loadToken = async () => {
            try {
                // For web support we might need AsyncStorage, but for mobile SecureStore is better
                // Since this is Expo, let's use SecureStore but handle web gracefully if needed
                // For now assuming mobile
                // const storedToken = await SecureStore.getItemAsync('userToken');
                // const storedUser = await SecureStore.getItemAsync('userData');

                // Mock implementation for now until SecureStore is installed
                const storedToken = null;

                if (storedToken) {
                    setAuthToken(storedToken);
                    setToken(storedToken);
                    // setUser(JSON.parse(storedUser));
                }
            } catch (e) {
                console.error(e);
            } finally {
                setIsLoading(false);
            }
        };

        loadToken();
    }, []);

    const login = async (newToken: string, newUser: any) => {
        setAuthToken(newToken);
        setToken(newToken);
        setUser(newUser);
        // await SecureStore.setItemAsync('userToken', newToken);
        // await SecureStore.setItemAsync('userData', JSON.stringify(newUser));
    };

    const logout = async () => {
        setAuthToken('');
        setToken(null);
        setUser(null);
        // await SecureStore.deleteItemAsync('userToken');
        // await SecureStore.deleteItemAsync('userData');
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
