import { jsx as _jsx } from "react/jsx-runtime";
import React, { createContext, useState, useContext } from 'react';
const AuthContext = createContext(undefined);
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    // Load user from localStorage on mount
    React.useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);
    const register = async (name, email, password) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            // Validation
            if (!email.includes('@'))
                throw new Error('Invalid email format');
            if (password.length < 8)
                throw new Error('Password must be at least 8 characters');
            if (!name)
                throw new Error('Name is required');
            const newUser = {
                id: Date.now().toString(),
                name,
                email,
            };
            localStorage.setItem('user', JSON.stringify(newUser));
            localStorage.setItem(`password_${email}`, password);
            setUser(newUser);
        }
        finally {
            setIsLoading(false);
        }
    };
    const login = async (email, password) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            const storedPassword = localStorage.getItem(`password_${email}`);
            const storedUser = localStorage.getItem('user');
            if (!storedPassword || storedPassword !== password) {
                throw new Error('Invalid email or password');
            }
            if (!storedUser) {
                throw new Error('User not found');
            }
            setUser(JSON.parse(storedUser));
        }
        finally {
            setIsLoading(false);
        }
    };
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };
    const updateProfile = async (name, email) => {
        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            const updatedUser = { ...user, name, email };
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
        }
        finally {
            setIsLoading(false);
        }
    };
    const changePassword = async (oldPassword, newPassword) => {
        setIsLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            if (!user)
                throw new Error('User not found');
            const storedPassword = localStorage.getItem(`password_${user.email}`);
            if (storedPassword !== oldPassword) {
                throw new Error('Current password is incorrect');
            }
            if (newPassword.length < 8) {
                throw new Error('New password must be at least 8 characters');
            }
            localStorage.setItem(`password_${user.email}`, newPassword);
        }
        finally {
            setIsLoading(false);
        }
    };
    return (_jsx(AuthContext.Provider, { value: { user, isLoading, register, login, logout, updateProfile, changePassword }, children: children }));
};
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
