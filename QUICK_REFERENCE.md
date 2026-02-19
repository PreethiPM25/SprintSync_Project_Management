# SprintSync - Quick Reference Guide 📚

## Commands Overview

```bash
# Development
npm run dev         # Start dev server (localhost:5173)
npm run tsc         # TypeScript type checking
npm run lint        # Run linter

# Production
npm run build       # Build for production
npm run preview     # Preview production build

# Deployment
vercel              # Deploy to Vercel
netlify deploy      # Deploy to Netlify
```

---

## Component Import Cheat Sheet

### Layout Components
```typescript
import { Sidebar } from '@/components/Sidebar'
import { Navbar } from '@/components/Navbar'
```

### Page Components
```typescript
import { Dashboard } from '@/pages/Dashboard'
import { ProjectBoard } from '@/pages/ProjectBoard'
import { Analytics } from '@/pages/Analytics'
import { Settings } from '@/pages/Settings'
```

### Project & Task Components
```typescript
import { ProjectCard } from '@/components/ProjectCard'
import { Column } from '@/components/Column'
import { TaskCard } from '@/components/TaskCard'
import { TaskModal } from '@/components/TaskModal'
```

### New Collaboration Components
```typescript
import { NotificationCenter } from '@/components/NotificationCenter'
import { TeamCollaboration } from '@/components/TeamCollaboration'
import { ActivityFeed } from '@/components/ActivityFeed'
```

---

## Hook Usage Guide

### Authentication
```typescript
import { useAuth } from '@/context/AuthContext'

const { user, isLoading, register, login, logout, updateProfile, changePassword } = useAuth()

// Usage
const handleLogin = async () => {
  await login(email, password)
}

if (!user) return <Navigate to="/login" />
```

### Project Management
```typescript
import { useProjects } from '@/context/ProjectContext'

const {
  projects,
  currentProject,
  createProject,
  updateProject,
  createTask,
  updateTask,
  deleteTask,
  moveTask,
  getTaskStats
} = useProjects()

// Usage
const stats = getTaskStats(projectId)
console.log(`${stats.completed} of ${stats.total} tasks done`)
```

### Notifications
```typescript
import { useNotifications } from '@/context/NotificationContext'

const {
  notifications,
  unreadCount,
  addNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification
} = useNotifications()

// Usage
addNotification({
  type: 'task-assigned',
  title: 'Assigned',
  message: 'You got a new task'
})
```

### Collaboration
```typescript
import {
  usePresence,
  useCollaborativeEdit,
  useActivityLog,
  useTeamChat
} from '@/utils/collaboration'

// Track presence
const { users, updatePresence } = usePresence(projectId)

// Log activities
const { activities, logActivity } = useActivityLog(projectId)

// Team chat
const { messages, sendMessage } = useTeamChat(projectId)
```

---

## API Service Quick Reference

### Projects API
```typescript
import { projectsAPI } from '@/utils/api'

await projectsAPI.getAll()              // Get all projects
await projectsAPI.getById(projectId)    // Get single project
await projectsAPI.create(projectData)   // Create new project
await projectsAPI.update(projectId, data) // Update project
await projectsAPI.delete(projectId)     // Delete project
await projectsAPI.addMember(projectId, email) // Add team member
await projectsAPI.removeMember(projectId, userId) // Remove member
```

### Tasks API
```typescript
import { tasksAPI } from '@/utils/api'

await tasksAPI.getByProject(projectId)  // Get project tasks
await tasksAPI.getById(taskId)          // Get single task
await tasksAPI.create(projectId, data)  // Create task
await tasksAPI.update(taskId, data)     // Update task
await tasksAPI.delete(taskId)           // Delete task
await tasksAPI.updateStatus(taskId, status) // Change status
```

### Comments API
```typescript
import { commentsAPI } from '@/utils/api'

await commentsAPI.getByTask(taskId)     // Get comments
await commentsAPI.create(taskId, text)  // Add comment
await commentsAPI.update(commentId, text) // Edit comment
await commentsAPI.delete(commentId)     // Delete comment
```

### Notifications API
```typescript
import { notificationsAPI } from '@/utils/api'

await notificationsAPI.getAll()         // Get notifications
await notificationsAPI.markAsRead(id)   // Mark read
await notificationsAPI.markAllAsRead()  // Mark all read
await notificationsAPI.delete(id)       // Delete notification
notificationsAPI.subscribeToWebSocket(callback) // WebSocket
```

### Analytics API
```typescript
import { analyticsAPI } from '@/utils/api'

await analyticsAPI.getProjectStats(projectId)
await analyticsAPI.getTeamPerformance()
await analyticsAPI.getTaskDistribution(projectId)
```

### Search API
```typescript
import { searchAPI } from '@/utils/api'

await searchAPI.searchTasks(query)      // Search tasks
await searchAPI.searchProjects(query)   // Search projects
```

### Collaboration API
```typescript
import { collaborationAPI } from '@/utils/api'

collaborationAPI.subscribeToProject(projectId, handler)
collaborationAPI.broadcastTaskUpdate(taskId, update)
```

### Auth API
```typescript
import { authAPI } from '@/utils/api'

await authAPI.register(email, password, name)
await authAPI.login(email, password)
await authAPI.logout()
await authAPI.updateProfile(userData)
await authAPI.changePassword(currentPassword, newPassword)
await authAPI.getCurrentUser()
```

---

## Environment Variables

**Development (.env.local)**
```
VITE_REACT_APP_API_URL=http://localhost:3000/api
```

**Staging (.env.staging)**
```
VITE_REACT_APP_API_URL=https://staging-api.example.com/api
```

**Production (.env.production)**
```
VITE_REACT_APP_API_URL=https://api.example.com/api
```

---

## TypeScript Interfaces

### User
```typescript
interface User {
  id: string
  email: string
  name: string
  profilePicture?: string
  createdAt: string
  updatedAt: string
}
```

### Project
```typescript
interface Project {
  id: string
  name: string
  description: string
  ownerId: string
  members: User[]
  tasks: Task[]
  createdAt: string
  updatedAt: string
  dueDate?: string
}
```

### Task
```typescript
interface Task {
  id: string
  projectId: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  assignee?: User
  dueDate?: string
  tags: string[]
  comments: Comment[]
  createdAt: string
  updatedAt: string
}
```

### Comment
```typescript
interface Comment {
  id: string
  taskId: string
  author: User
  text: string
  createdAt: string
  updatedAt: string
}
```

### Notification
```typescript
interface Notification {
  id: string
  type: 'task-assigned' | 'deadline-approaching' | 'task-completed' | 'comment-added' | 'team-joined'
  title: string
  message: string
  read: boolean
  timestamp: string
  data?: Record<string, any>
}
```

---

## Common Patterns

### Protected Route
```typescript
import { Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth()

  if (isLoading) return <div>Loading...</div>
  if (!user) return <Navigate to="/login" />

  return children
}
```

### Loading & Error Handling
```typescript
const [loading, setLoading] = useState(false)
const [error, setError] = useState<string | null>(null)

const handleAction = async () => {
  try {
    setLoading(true)
    setError(null)
    const result = await someApiCall()
    // Handle success
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Unknown error')
    addNotification({
      type: 'error',
      title: 'Error',
      message: error
    })
  } finally {
    setLoading(false)
  }
}
```

### Form Submission
```typescript
const [formData, setFormData] = useState({ title: '', description: '' })

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  
  if (!formData.title) {
    addNotification({
      type: 'error',
      title: 'Validation Error',
      message: 'Title is required'
    })
    return
  }
  
  createProject(formData)
}
```

### Real-time Update Pattern
```typescript
useEffect(() => {
  const unsubscribe = collaborationAPI.subscribeToProject(
    projectId,
    (update) => {
      // Handle real-time update
      updateProject(projectId, update)
    }
  )

  return () => unsubscribe?.()
}, [projectId])
```

---

## CSS Variables

### Theme Colors
```css
--primary: #2563eb          /* Blue */
--primary-light: #dbeafe
--primary-dark: #0c4a6e

--success: #16a34a          /* Green */
--warning: #ca8a04          /* Yellow */
--error: #dc2626            /* Red */

--light: #f8fafc            /* Light background */
--dark: #1e293b             /* Dark background */

--text-primary: #1e293b     /* Dark text */
--text-secondary: #64748b
--border: #e2e8f0
```

### Font Scale
```css
--text-xs: 12px;
--text-sm: 14px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 20px;
--text-2xl: 24px;

--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
```

---

## File Locations

| Item | Location |
|------|----------|
| Global Styles | `src/styles/global.css` |
| Page Styles | `src/styles/pages.css` |
| Component Styles | `src/styles/components.css` |
| API Service | `src/utils/api.ts` |
| Collaboration Utils | `src/utils/collaboration.ts` |
| Auth Context | `src/context/AuthContext.tsx` |
| Project Context | `src/context/ProjectContext.tsx` |
| Notification Context | `src/context/NotificationContext.tsx` |
| Router Config | `src/App.tsx` |
| Entry Point | `src/main.tsx` |
| Vite Config | `vite.config.ts` |
| TypeScript Config | `tsconfig.json` |

---

## Debugging Tips

### Check State in DevTools
```javascript
// In browser console
localStorage.getItem('user')
localStorage.getItem('projects')
localStorage.getItem('notifications')
```

### Monitor API Calls
- Open DevTools → Network tab
- Filter by XHR/Fetch
- Check request/response payload

### Inspect Component State
- Install React Developer Tools extension
- Open DevTools → Components tab
- Select component and view state/props

### Check WebSocket
- DevTools → Network → Filter WS
- Monitor Messages tab for real-time data

---

## Performance Checklist

- [ ] Bundle size < 100KB gzipped
- [ ] Lighthouse score > 80
- [ ] First Contentful Paint < 2s
- [ ] Time to Interactive < 3.5s
- [ ] Images optimized and lazy loaded
- [ ] CSS minified and concatenated
- [ ] JavaScript tree-shaken and minified
- [ ] No console errors or warnings

---

## Testing Checklist

- [ ] Authentication flow (register → login → dashboard)
- [ ] Create project and add tasks
- [ ] Drag and drop tasks between columns
- [ ] Search and filter functionality
- [ ] Add comments to task
- [ ] View analytics and metrics
- [ ] Toggle dark/light mode
- [ ] Responsive design on mobile
- [ ] Notifications display correctly
- [ ] Real-time updates (when backend connected)

---

## Deployment Checklist

- [ ] Build succeeds (`npm run build`)
- [ ] No TypeScript errors
- [ ] Environment variables configured
- [ ] API URL updated for production
- [ ] Bundle size optimized
- [ ] Security headers configured
- [ ] CORS properly set
- [ ] Rate limiting configured
- [ ] Monitoring set up
- [ ] Backup strategy in place

---

**Keep this guide handy for quick reference!** 📖
