import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import * as storage from '../services/storageService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const storedUser = await storage.getUser();
            if (storedUser) {
                setUser(storedUser);
            }
            setLoading(false);
        };
        loadUser();
    }, []);

    const login = async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        const { accessToken, refreshToken, user: userData } = response.data;

        await storage.saveTokens(accessToken, refreshToken);
        await storage.saveUser(userData);
        setUser(userData);
    };

    const register = async (email, password) => {
        const response = await api.post('/auth/register', { email, password });
        const { accessToken, refreshToken, user: userData } = response.data;

        await storage.saveTokens(accessToken, refreshToken);
        await storage.saveUser(userData);
        setUser(userData);
    };

    const logout = async () => {
        const refreshToken = await storage.getRefreshToken();
        await api.post('/auth/logout', { refreshToken }).catch(() => { });
        await storage.clearTokens();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
