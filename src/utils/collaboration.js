import { useEffect, useState } from 'react';
/**
 * Hook for tracking user presence in real-time
 * This would connect to a WebSocket server in production
 */
export const usePresence = (projectId) => {
    const [users, setUsers] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    useEffect(() => {
        // Simulate presence tracking
        const presenceData = localStorage.getItem(`presence:${projectId}`);
        if (presenceData) {
            setUsers(JSON.parse(presenceData));
        }
        setIsConnected(true);
        // In production, this would connect to WebSocket
        // const ws = new WebSocket(`wss://api.example.com/presence/${projectId}`)
        // ws.onmessage = (event) => setUsers(JSON.parse(event.data))
        return () => {
            setIsConnected(false);
        };
    }, [projectId]);
    const updatePresence = (user) => {
        setUsers(prev => {
            const updated = prev.filter(u => u.userId !== user.userId);
            const newUsers = [...updated, { ...user, lastActive: new Date().toISOString() }];
            localStorage.setItem(`presence:${projectId}`, JSON.stringify(newUsers));
            return newUsers;
        });
    };
    const removeUser = (userId) => {
        setUsers(prev => {
            const updated = prev.filter(u => u.userId !== userId);
            localStorage.setItem(`presence:${projectId}`, JSON.stringify(updated));
            return updated;
        });
    };
    return {
        users,
        isConnected,
        updatePresence,
        removeUser,
    };
};
/**
 * Hook for collaborative task editing
 */
export const useCollaborativeEdit = (taskId) => {
    const [locks, setLocks] = useState({});
    const [changes, setChanges] = useState([]);
    const acquireLock = (userId, name) => {
        setLocks(prev => ({
            ...prev,
            [taskId]: { userId, name },
        }));
    };
    const releaseLock = () => {
        setLocks(prev => {
            const updated = { ...prev };
            delete updated[taskId];
            return updated;
        });
    };
    const broadcastChange = (change) => {
        setChanges(prev => [...prev, { ...change, timestamp: Date.now() }]);
    };
    const isLockedByOther = (userId) => {
        const lock = locks[taskId];
        return lock && lock.userId !== userId;
    };
    return {
        locks,
        changes,
        acquireLock,
        releaseLock,
        broadcastChange,
        isLockedByOther,
    };
};
/**
 * Hook for real-time activity tracking
 */
export const useActivityLog = (projectId) => {
    const [activities, setActivities] = useState([]);
    const logActivity = (type, description, metadata) => {
        const activity = {
            id: Date.now().toString(),
            type,
            description,
            timestamp: new Date().toISOString(),
            metadata,
        };
        setActivities(prev => [activity, ...prev].slice(0, 100)); // Keep last 100 activities
        localStorage.setItem(`activities:${projectId}`, JSON.stringify(activities));
    };
    const getActivityHistory = () => {
        const stored = localStorage.getItem(`activities:${projectId}`);
        return stored ? JSON.parse(stored) : [];
    };
    return {
        activities,
        logActivity,
        getActivityHistory,
    };
};
/**
 * Hook for team messaging / Real-time chat
 */
export const useTeamChat = (projectId) => {
    const [messages, setMessages] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    useEffect(() => {
        // Load existing messages
        const stored = localStorage.getItem(`chat:${projectId}`);
        if (stored) {
            setMessages(JSON.parse(stored));
        }
        setIsConnected(true);
    }, [projectId]);
    const sendMessage = (text, author) => {
        const message = {
            id: Date.now().toString(),
            text,
            author,
            timestamp: new Date().toISOString(),
        };
        const updated = [...messages, message];
        setMessages(updated);
        localStorage.setItem(`chat:${projectId}`, JSON.stringify(updated));
    };
    return {
        messages,
        isConnected,
        sendMessage,
    };
};
