import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useState, useContext, useEffect } from 'react';
const NotificationContext = createContext(undefined);
export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem('notifications');
        if (stored) {
            setNotifications(JSON.parse(stored));
        }
    }, []);
    // Save to localStorage whenever notifications change
    useEffect(() => {
        localStorage.setItem('notifications', JSON.stringify(notifications));
    }, [notifications]);
    const addNotification = (notification) => {
        const newNotification = {
            ...notification,
            id: Date.now().toString(),
            read: false,
            createdAt: new Date().toISOString(),
        };
        setNotifications([newNotification, ...notifications]);
    };
    const markAsRead = (notificationId) => {
        setNotifications(notifications.map(notif => notif.id === notificationId ? { ...notif, read: true } : notif));
    };
    const markAllAsRead = () => {
        setNotifications(notifications.map(notif => ({ ...notif, read: true })));
    };
    const deleteNotification = (notificationId) => {
        setNotifications(notifications.filter(notif => notif.id !== notificationId));
    };
    const clearAll = () => {
        setNotifications([]);
    };
    const unreadCount = notifications.filter(n => !n.read).length;
    return (_jsx(NotificationContext.Provider, { value: {
            notifications,
            unreadCount,
            addNotification,
            markAsRead,
            markAllAsRead,
            deleteNotification,
            clearAll,
        }, children: children }));
};
export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications must be used within NotificationProvider');
    }
    return context;
};
