# SprintSync - Getting Started Guide 🚀

Welcome to SprintSync! This guide will walk you through everything you need to know to get started developing and deploying the application.

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Project Setup](#project-setup)
3. [Understanding the Project](#understanding-the-project)
4. [Development Workflow](#development-workflow)
5. [Building & Testing](#building--testing)
6. [Deployment](#deployment)
7. [Backend Integration](#backend-integration)
8. [Common Tasks](#common-tasks)
9. [Getting Help](#getting-help)

---

## System Requirements

```
✓ Node.js 16.0 or higher
✓ npm 7+ or yarn 1.22+
✓ Git for version control
✓ Modern web browser (Chrome, Firefox, Safari, Edge)
✓ Code editor (VS Code recommended)
```

### Verify Installation

```bash
node --version     # Should be v16.0.0 or higher
npm --version      # Should be 7.0.0 or higher
git --version      # Should be 2.20.0 or higher
```

---

## Project Setup

### 1. Clone the Repository

```bash
# Using HTTPS
git clone https://github.com/yourusername/sprintsync.git

# Or using SSH
git clone git@github.com:yourusername/sprintsync.git

cd SprintSync
```

### 2. Install Dependencies

```bash
npm install
```

This will download and install all required packages from `package.json`.

### 3. Verify Installation

```bash
npm run tsc          # TypeScript type checking
npm run dev --help   # Should show dev script options
```

### 4. Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.4.21  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Open your browser and go to `http://localhost:5173` ✓

---

## Understanding the Project

### Architecture Overview

```
User Interface (React Components)
         ↓
Router (React Router)
         ↓
Context Providers (State Management)
         ↓
API Service Layer (src/utils/api.ts)
         ↓
Backend API (Node.js, Python, etc.)
```

### Key Concepts

#### 1. **React Components**
Components are reusable UI pieces. SprintSync has 9 main components:

```
Sidebar, Navbar          → Layout components
ProjectCard, Column      → Project/task components
TaskCard, TaskModal      → Task display components
NotificationCenter, TeamCollaboration, ActivityFeed → New collab components
```

#### 2. **Context Providers**
Global state management without Redux:

- **AuthContext** - User login/authentication
- **ProjectContext** - Projects and tasks
- **NotificationContext** - Notifications

Usage:
```typescript
const { user, login } = useAuth()        // Get auth state
const { projects } = useProjects()       // Get projects
const { notifications } = useNotifications() // Get notifications
```

#### 3. **API Service Layer**
All backend calls go through `src/utils/api.ts`:

```typescript
import { projectsAPI, tasksAPI } from '@/utils/api'

const projects = await projectsAPI.getAll()
await tasksAPI.create(projectId, taskData)
```

#### 4. **Routing**
Pages are managed by React Router:

```typescript
// In src/App.tsx
<Routes>
  <Route path="/" element={<Landing />} />
  <Route path="/login" element={<Login />} />
  <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
  {/* ... more routes */}
</Routes>
```

### Data Flow Example: Creating a Task

```
1. User fills TaskModal form and clicks "Create"
   ↓
2. TaskModal calls useProjects() hook
   ↓
3. Hook calls projectContext.createTask()
   ↓
4. ProjectContext calls tasksAPI.create()
   ↓
5. API service sends POST request to backend
   ↓
6. Backend creates task and responds with data
   ↓
7. ProjectContext updates local state
   ↓
8. Components re-render with new task
```

---

## Development Workflow

### 1. Creating a New Component

```bash
# Create new component file
# File: src/components/MyComponent.tsx

import React from 'react'

interface MyComponentProps {
  title: string
  onAction: () => void
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, onAction }) => {
  return (
    <div className="my-component">
      <h1>{title}</h1>
      <button onClick={onAction}>Click me</button>
    </div>
  )
}
```

### 2. Adding Component Styles

```css
/* File: src/styles/components.css */

.my-component {
  padding: 20px;
  background: var(--light);
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.my-component h1 {
  font-size: var(--text-xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: 12px;
}

.my-component button {
  padding: 8px 16px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
```

### 3. Using Hooks in Components

```typescript
import { useAuth } from '@/context/AuthContext'
import { useProjects } from '@/context/ProjectContext'
import { useNotifications } from '@/context/NotificationContext'

const MyPage = () => {
  // Access global state
  const { user } = useAuth()
  const { projects, createProject } = useProjects()
  const { addNotification } = useNotifications()

  const handleCreateProject = async () => {
    try {
      await createProject({ name: 'New Project' })
      addNotification({
        type: 'success',
        title: 'Success',
        message: 'Project created!'
      })
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: 'Failed to create project'
      })
    }
  }

  if (!user) return <Navigate to="/login" />

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <button onClick={handleCreateProject}>Create Project</button>
    </div>
  )
}
```

### 4. Hot Module Replacement (HMR)

During development, changes automatically reload:

```bash
# Terminal shows:
# [vite] hmr update received [src/components/MyComponent.tsx]
```

No need to manually refresh! Just save and see changes instantly.

### 5. TypeScript Type Checking

```bash
# Check for type errors (recommended before commits)
npm run tsc

# Should output:
# tsc: No issues found in 42 files
```

---

## Building & Testing

### Development Build

```bash
npm run dev
```

### Production Preview Build

```bash
# Build for production
npm run build

# Preview the build locally
npm run preview
```

### Type Checking

```bash
# Run full TypeScript check
npm run tsc

# This is quick and catches issues early
```

### Testing Your Changes

**Manual Testing Checklist:**
- [ ] Start dev server (`npm run dev`)
- [ ] Register new account
- [ ] Create a project
- [ ] Add tasks to the project
- [ ] Drag tasks between columns
- [ ] Test search/filter
- [ ] Add comments to a task
- [ ] View analytics
- [ ] Toggle dark mode
- [ ] Test on mobile view (DevTools)

---

## Deployment

### Option 1: Vercel (Recommended)

**1. Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

**2. Deploy to Vercel**
```bash
npm install -g vercel
vercel
```

**3. Add Environment Variables**
```
VITE_REACT_APP_API_URL=https://your-backend-api.com/api
```

### Option 2: Netlify

**1. Connect GitHub Repository**
- Go to [netlify.com](https://netlify.com)
- Click "New site from Git"
- Select your repository

**2. Configure Build Settings**
```
Build command: npm run build
Publish directory: dist
```

**3. Set Environment Variables**
```
VITE_REACT_APP_API_URL=https://your-backend-api.com/api
```

For complete deployment guide, see [DEPLOYMENT.md](DEPLOYMENT.md)

---

## Backend Integration

### Overview

The frontend is ready for backend integration. All API calls go through `src/utils/api.ts`.

### Step 1: Set Up Local Backend

Example with Node.js/Express:

```javascript
// backend/server.js
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// Auth endpoints
app.post('/api/auth/register', (req, res) => {
  // Implement registration
})

app.post('/api/auth/login', (req, res) => {
  // Implement login
})

// Projects endpoints
app.get('/api/projects', (req, res) => {
  // Return projects
})

// ... more endpoints

app.listen(3000, () => console.log('Server running on :3000'))
```

### Step 2: Update Environment Variables

**`.env.local`** (development):
```
VITE_REACT_APP_API_URL=http://localhost:3000/api
```

### Step 3: Test the Integration

```bash
# 1. Start backend
cd backend
npm start

# 2. In another terminal, start frontend
npm run dev

# 3. Test API calls in browser console
```

### Step 4: Deploy Backend

Deploy your backend to a service like:
- **Heroku** - `npm start`
- **Railway** - Git push deploy
- **Render** - Git push deploy
- **AWS** - EC2, Lambda, etc.

Update `.env.production`:
```
VITE_REACT_APP_API_URL=https://your-backend-api.com/api
```

For complete API specification, see [DEPLOYMENT.md](DEPLOYMENT.md#backend-api-specification)

---

## Common Tasks

### Adding a New Page

```bash
# 1. Create page component
# File: src/pages/NewPage.tsx

import React from 'react'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'

export const NewPage = () => {
  return (
    <div className="page">
      <Sidebar />
      <div className="main">
        <Navbar />
        <div className="content">
          <h1>New Page</h1>
        </div>
      </div>
    </div>
  )
}
```

```bash
# 2. Update router
# File: src/App.tsx

import { NewPage } from '@/pages/NewPage'

<Route path="/newpage" element={
  <ProtectedRoute>
    <NewPage />
  </ProtectedRoute>
} />
```

```bash
# 3. Add navigation link
# File: src/components/Sidebar.tsx

<a href="/newpage">New Page</a>
```

### Modifying API Endpoints

**Current Implementation (LocalStorage):**
```typescript
// src/utils/api.ts - Already has placeholders for backend

export const projectsAPI = {
  async getAll() {
    // Currently returns from localStorage
    // When backend ready: return fetch(`${API_URL}/projects`)
  }
}
```

**To Add Backend Support:**
```typescript
const API_URL = import.meta.env.VITE_REACT_APP_API_URL

export const projectsAPI = {
  async getAll() {
    const response = await fetch(`${API_URL}/projects`, {
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    })
    return response.json()
  }
}
```

### Adding Global State

```typescript
// 1. Create context
// File: src/context/NewContext.tsx

import { createContext, useContext, useState } from 'react'

interface ContextValue {
  data: any[]
}

const NewContext = createContext<ContextValue | undefined>(undefined)

export const NewProvider = ({ children }) => {
  const [data, setData] = useState([])

  return (
    <NewContext.Provider value={{ data }}>
      {children}
    </NewContext.Provider>
  )
}

export const useNewContext = () => {
  const context = useContext(NewContext)
  if (!context) throw new Error('useNewContext must be used within NewProvider')
  return context
}
```

```typescript
// 2. Wire up provider
// File: src/main.tsx

<AuthProvider>
  <ProjectProvider>
    <NotificationProvider>
      <NewProvider>
        <App />
      </NewProvider>
    </NotificationProvider>
  </ProjectProvider>
</AuthProvider>
```

```typescript
// 3. Use in components
const MyComponent = () => {
  const { data } = useNewContext()
}
```

---

## Getting Help

### Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main project overview |
| `DEPLOYMENT.md` | Deployment and backend integration |
| `ADVANCED_FEATURES.md` | Collaboration and notifications guide |
| `PROJECT_STRUCTURE.md` | Detailed file structure and organization |
| `QUICK_REFERENCE.md` | Commands, imports, and common patterns |

### Debugging

**Enable TypeScript Strict Mode:**
```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true
  }
}
```

**Browser DevTools Tips:**

1. **Check Console**
   - Look for TypeScript or runtime errors
   - Check API responses in Network tab

2. **Inspect Components**
   - React DevTools extension
   - Check state/props of components
   - Monitor re-renders

3. **Check LocalStorage**
   - DevTools → Application → LocalStorage
   - Keys: `user`, `projects`, `notifications`

4. **Monitor Network**
   - DevTools → Network tab
   - Filter XHR/Fetch requests
   - Check request/response headers and body

### VS Code Extensions (Recommended)

```
ES7+ React/Redux/React-Native snippets
Prettier - Code formatter
ESLint
Thunder Client (API testing)
```

### Useful Resources

- **React Docs**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org
- **Vite**: https://vitejs.dev
- **React Router**: https://reactrouter.com
- **MDN Web Docs**: https://developer.mozilla.org

---

## Quick Troubleshooting

### Issue: Port 5173 Already in Use

```bash
# Find process using port
lsof -i :5173

# Kill process
kill -9 <PID>

# Or use different port
npm run dev -- --port 5174
```

### Issue: Dependencies Not Installed

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue: TypeScript Errors

```bash
# Check for errors
npm run tsc

# Most issues are in tsconfig.json
# Ensure moduleResolution is "bundler"
```

### Issue: API Calls Failing

```bash
# 1. Check environment variable
echo $VITE_REACT_APP_API_URL

# 2. Check API URL in src/utils/api.ts
// Should be: import.meta.env.VITE_REACT_APP_API_URL

# 3. Verify backend is running
curl http://localhost:3000/api/projects
```

---

## Next Steps

1. ✅ **Set up project** - Follow "Project Setup" section
2. ✅ **Understand architecture** - Read "Understanding the Project"
3. ✅ **Start developing** - Use "Common Tasks" as reference
4. ✅ **Integrate backend** - See "Backend Integration"
5. ✅ **Deploy to production** - Follow "Deployment" section

---

## Pro Tips

1. **Use Git Branches** for features
   ```bash
   git checkout -b feature/new-feature
   ```

2. **Commit Frequently** with clear messages
   ```bash
   git commit -m "feat: add notification feature"
   ```

3. **Type Everything** in TypeScript
   ```typescript
   const handleClick = (e: React.MouseEvent) => {}
   ```

4. **Test in Browser** during development
   - Use React DevTools
   - Check Network tab for API calls
   - Clear LocalStorage to reset state

5. **Read Error Messages** carefully
   - TypeScript errors are informative
   - Console shows exact issues

---

## Questions?

Check these resources:
1. [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Fast lookups
2. [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - File organization
3. [ADVANCED_FEATURES.md](ADVANCED_FEATURES.md) - Feature guide
4. [DEPLOYMENT.md](DEPLOYMENT.md) - Backend & deployment
5. Source code comments - Most functions are documented

**Happy coding! 🚀**
