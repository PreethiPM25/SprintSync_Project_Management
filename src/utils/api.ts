/**
 * API Service Configuration
 * This layer abstracts all backend API calls
 * 
 * To use a real backend:
 * 1. Replace API_BASE_URL with your backend URL
 * 2. Update all methods to use real endpoints
 * 3. Add proper error handling
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api'

// Headers configuration
const getHeaders = (): HeadersInit => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
})

/**
 * Generic API request handler
 */
async function apiCall<T>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  body?: any
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`

  try {
    const response = await fetch(url, {
      method,
      headers: getHeaders(),
      body: body ? JSON.stringify(body) : undefined,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'API request failed')
    }

    return await response.json()
  } catch (error) {
    console.error(`API Error [${method} ${endpoint}]:`, error)
    throw error
  }
}

/**
 * Authentication API endpoints
 */
export const authAPI = {
  register: async (name: string, email: string, password: string) => {
    return apiCall('/auth/register', 'POST', { name, email, password })
  },

  login: async (email: string, password: string) => {
    return apiCall('/auth/login', 'POST', { email, password })
  },

  logout: async () => {
    return apiCall('/auth/logout', 'POST')
  },

  updateProfile: async (name: string, email: string) => {
    return apiCall('/auth/profile', 'PUT', { name, email })
  },

  changePassword: async (oldPassword: string, newPassword: string) => {
    return apiCall('/auth/password', 'PUT', { oldPassword, newPassword })
  },

  getCurrentUser: async () => {
    return apiCall('/auth/me', 'GET')
  },
}

/**
 * Projects API endpoints
 */
export const projectsAPI = {
  getAll: async () => {
    return apiCall('/projects', 'GET')
  },

  getById: async (projectId: string) => {
    return apiCall(`/projects/${projectId}`, 'GET')
  },

  create: async (projectData: any) => {
    return apiCall('/projects', 'POST', projectData)
  },

  update: async (projectId: string, projectData: any) => {
    return apiCall(`/projects/${projectId}`, 'PUT', projectData)
  },

  delete: async (projectId: string) => {
    return apiCall(`/projects/${projectId}`, 'DELETE')
  },

  addMember: async (projectId: string, email: string) => {
    return apiCall(`/projects/${projectId}/members`, 'POST', { email })
  },

  removeMember: async (projectId: string, userId: string) => {
    return apiCall(`/projects/${projectId}/members/${userId}`, 'DELETE')
  },
}

/**
 * Tasks API endpoints
 */
export const tasksAPI = {
  getByProject: async (projectId: string) => {
    return apiCall(`/projects/${projectId}/tasks`, 'GET')
  },

  getById: async (projectId: string, taskId: string) => {
    return apiCall(`/projects/${projectId}/tasks/${taskId}`, 'GET')
  },

  create: async (projectId: string, taskData: any) => {
    return apiCall(`/projects/${projectId}/tasks`, 'POST', taskData)
  },

  update: async (projectId: string, taskId: string, taskData: any) => {
    return apiCall(`/projects/${projectId}/tasks/${taskId}`, 'PUT', taskData)
  },

  delete: async (projectId: string, taskId: string) => {
    return apiCall(`/projects/${projectId}/tasks/${taskId}`, 'DELETE')
  },

  updateStatus: async (projectId: string, taskId: string, status: string) => {
    return apiCall(`/projects/${projectId}/tasks/${taskId}/status`, 'PUT', { status })
  },
}

/**
 * Comments API endpoints
 */
export const commentsAPI = {
  getByTask: async (projectId: string, taskId: string) => {
    return apiCall(`/projects/${projectId}/tasks/${taskId}/comments`, 'GET')
  },

  add: async (projectId: string, taskId: string, content: string) => {
    return apiCall(`/projects/${projectId}/tasks/${taskId}/comments`, 'POST', { content })
  },

  delete: async (projectId: string, taskId: string, commentId: string) => {
    return apiCall(`/projects/${projectId}/tasks/${taskId}/comments/${commentId}`, 'DELETE')
  },
}

/**
 * Notifications API endpoints
 */
export const notificationsAPI = {
  getAll: async () => {
    return apiCall('/notifications', 'GET')
  },

  markAsRead: async (notificationId: string) => {
    return apiCall(`/notifications/${notificationId}/read`, 'PUT')
  },

  markAllAsRead: async () => {
    return apiCall('/notifications/read-all', 'PUT')
  },

  delete: async (notificationId: string) => {
    return apiCall(`/notifications/${notificationId}`, 'DELETE')
  },

  subscribeToWebSocket: (onMessage: (data: any) => void) => {
    const token = localStorage.getItem('token')
    const ws = new WebSocket(
      `${API_BASE_URL.replace('http', 'ws')}/notifications/ws?token=${token}`
    )
    ws.onmessage = (event) => onMessage(JSON.parse(event.data))
    return ws
  },
}

/**
 * Analytics API endpoints
 */
export const analyticsAPI = {
  getProjectStats: async (projectId: string) => {
    return apiCall(`/projects/${projectId}/analytics/stats`, 'GET')
  },

  getTaskDistribution: async (projectId: string) => {
    return apiCall(`/projects/${projectId}/analytics/distribution`, 'GET')
  },

  getTeamPerformance: async (projectId: string) => {
    return apiCall(`/projects/${projectId}/analytics/team`, 'GET')
  },
}

/**
 * Search API endpoints
 */
export const searchAPI = {
  searchTasks: async (projectId: string, query: string) => {
    return apiCall(`/projects/${projectId}/search?q=${encodeURIComponent(query)}`, 'GET')
  },

  searchProjects: async (query: string) => {
    return apiCall(`/search?q=${encodeURIComponent(query)}`, 'GET')
  },
}

/**
 * Real-time collaboration API
 */
export const collaborationAPI = {
  subscribeToProject: (projectId: string, onUpdate: (data: any) => void) => {
    const token = localStorage.getItem('token')
    const ws = new WebSocket(
      `${API_BASE_URL.replace('http', 'ws')}/projects/${projectId}/collaborate?token=${token}`
    )
    ws.onmessage = (event) => onUpdate(JSON.parse(event.data))
    return ws
  },

  broadcastTaskUpdate: async (projectId: string, taskId: string, update: any) => {
    return apiCall(`/projects/${projectId}/collaborate/broadcast`, 'POST', {
      type: 'task-update',
      taskId,
      update,
    })
  },
}

export default {
  authAPI,
  projectsAPI,
  tasksAPI,
  commentsAPI,
  notificationsAPI,
  analyticsAPI,
  searchAPI,
  collaborationAPI,
}
