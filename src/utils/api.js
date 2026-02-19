/**
 * API Service Configuration
 * This layer abstracts all backend API calls
 *
 * To use a real backend:
 * 1. Replace API_BASE_URL with your backend URL
 * 2. Update all methods to use real endpoints
 * 3. Add proper error handling
 */
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
// Headers configuration
const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
});
/**
 * Generic API request handler
 */
async function apiCall(endpoint, method = 'GET', body) {
    const url = `${API_BASE_URL}${endpoint}`;
    try {
        const response = await fetch(url, {
            method,
            headers: getHeaders(),
            body: body ? JSON.stringify(body) : undefined,
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'API request failed');
        }
        return await response.json();
    }
    catch (error) {
        console.error(`API Error [${method} ${endpoint}]:`, error);
        throw error;
    }
}
/**
 * Authentication API endpoints
 */
export const authAPI = {
    register: async (name, email, password) => {
        return apiCall('/auth/register', 'POST', { name, email, password });
    },
    login: async (email, password) => {
        return apiCall('/auth/login', 'POST', { email, password });
    },
    logout: async () => {
        return apiCall('/auth/logout', 'POST');
    },
    updateProfile: async (name, email) => {
        return apiCall('/auth/profile', 'PUT', { name, email });
    },
    changePassword: async (oldPassword, newPassword) => {
        return apiCall('/auth/password', 'PUT', { oldPassword, newPassword });
    },
    getCurrentUser: async () => {
        return apiCall('/auth/me', 'GET');
    },
};
/**
 * Projects API endpoints
 */
export const projectsAPI = {
    getAll: async () => {
        return apiCall('/projects', 'GET');
    },
    getById: async (projectId) => {
        return apiCall(`/projects/${projectId}`, 'GET');
    },
    create: async (projectData) => {
        return apiCall('/projects', 'POST', projectData);
    },
    update: async (projectId, projectData) => {
        return apiCall(`/projects/${projectId}`, 'PUT', projectData);
    },
    delete: async (projectId) => {
        return apiCall(`/projects/${projectId}`, 'DELETE');
    },
    addMember: async (projectId, email) => {
        return apiCall(`/projects/${projectId}/members`, 'POST', { email });
    },
    removeMember: async (projectId, userId) => {
        return apiCall(`/projects/${projectId}/members/${userId}`, 'DELETE');
    },
};
/**
 * Tasks API endpoints
 */
export const tasksAPI = {
    getByProject: async (projectId) => {
        return apiCall(`/projects/${projectId}/tasks`, 'GET');
    },
    getById: async (projectId, taskId) => {
        return apiCall(`/projects/${projectId}/tasks/${taskId}`, 'GET');
    },
    create: async (projectId, taskData) => {
        return apiCall(`/projects/${projectId}/tasks`, 'POST', taskData);
    },
    update: async (projectId, taskId, taskData) => {
        return apiCall(`/projects/${projectId}/tasks/${taskId}`, 'PUT', taskData);
    },
    delete: async (projectId, taskId) => {
        return apiCall(`/projects/${projectId}/tasks/${taskId}`, 'DELETE');
    },
    updateStatus: async (projectId, taskId, status) => {
        return apiCall(`/projects/${projectId}/tasks/${taskId}/status`, 'PUT', { status });
    },
};
/**
 * Comments API endpoints
 */
export const commentsAPI = {
    getByTask: async (projectId, taskId) => {
        return apiCall(`/projects/${projectId}/tasks/${taskId}/comments`, 'GET');
    },
    add: async (projectId, taskId, content) => {
        return apiCall(`/projects/${projectId}/tasks/${taskId}/comments`, 'POST', { content });
    },
    delete: async (projectId, taskId, commentId) => {
        return apiCall(`/projects/${projectId}/tasks/${taskId}/comments/${commentId}`, 'DELETE');
    },
};
/**
 * Notifications API endpoints
 */
export const notificationsAPI = {
    getAll: async () => {
        return apiCall('/notifications', 'GET');
    },
    markAsRead: async (notificationId) => {
        return apiCall(`/notifications/${notificationId}/read`, 'PUT');
    },
    markAllAsRead: async () => {
        return apiCall('/notifications/read-all', 'PUT');
    },
    delete: async (notificationId) => {
        return apiCall(`/notifications/${notificationId}`, 'DELETE');
    },
    subscribeToWebSocket: (onMessage) => {
        const token = localStorage.getItem('token');
        const ws = new WebSocket(`${API_BASE_URL.replace('http', 'ws')}/notifications/ws?token=${token}`);
        ws.onmessage = (event) => onMessage(JSON.parse(event.data));
        return ws;
    },
};
/**
 * Analytics API endpoints
 */
export const analyticsAPI = {
    getProjectStats: async (projectId) => {
        return apiCall(`/projects/${projectId}/analytics/stats`, 'GET');
    },
    getTaskDistribution: async (projectId) => {
        return apiCall(`/projects/${projectId}/analytics/distribution`, 'GET');
    },
    getTeamPerformance: async (projectId) => {
        return apiCall(`/projects/${projectId}/analytics/team`, 'GET');
    },
};
/**
 * Search API endpoints
 */
export const searchAPI = {
    searchTasks: async (projectId, query) => {
        return apiCall(`/projects/${projectId}/search?q=${encodeURIComponent(query)}`, 'GET');
    },
    searchProjects: async (query) => {
        return apiCall(`/search?q=${encodeURIComponent(query)}`, 'GET');
    },
};
/**
 * Real-time collaboration API
 */
export const collaborationAPI = {
    subscribeToProject: (projectId, onUpdate) => {
        const token = localStorage.getItem('token');
        const ws = new WebSocket(`${API_BASE_URL.replace('http', 'ws')}/projects/${projectId}/collaborate?token=${token}`);
        ws.onmessage = (event) => onUpdate(JSON.parse(event.data));
        return ws;
    },
    broadcastTaskUpdate: async (projectId, taskId, update) => {
        return apiCall(`/projects/${projectId}/collaborate/broadcast`, 'POST', {
            type: 'task-update',
            taskId,
            update,
        });
    },
};
export default {
    authAPI,
    projectsAPI,
    tasksAPI,
    commentsAPI,
    notificationsAPI,
    analyticsAPI,
    searchAPI,
    collaborationAPI,
};
