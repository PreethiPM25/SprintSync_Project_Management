# SprintSync - Project Structure & File Guide 📁

## Directory Structure

```
SprintSync/
├── public/                           # Static assets
│   └── vite.svg
│
├── src/
│   ├── components/                  # Reusable React components
│   │   ├── Sidebar.tsx              # Left navigation sidebar (250px)
│   │   ├── Navbar.tsx               # Top navigation bar
│   │   ├── ProjectCard.tsx          # Project display card (dashboard)
│   │   ├── Column.tsx               # Kanban column (board)
│   │   ├── TaskCard.tsx             # Individual task card
│   │   ├── TaskModal.tsx            # Task details modal
│   │   ├── NotificationCenter.tsx   # 🆕 Notification dropdown
│   │   ├── TeamCollaboration.tsx    # 🆕 Team presence widget
│   │   └── ActivityFeed.tsx         # 🆕 Activity log display
│   │
│   ├── context/                     # React Context providers
│   │   ├── AuthContext.tsx          # User authentication state
│   │   ├── ProjectContext.tsx       # Project/task management state
│   │   └── NotificationContext.tsx  # 🆕 Notification state
│   │
│   ├── pages/                       # Full page components
│   │   ├── Landing.tsx              # Public landing page
│   │   ├── Login.tsx                # Login page
│   │   ├── Register.tsx             # Registration page
│   │   ├── Dashboard.tsx            # Project overview (protected)
│   │   ├── ProjectBoard.tsx         # Kanban board (protected)
│   │   ├── Analytics.tsx            # Metrics dashboard (protected)
│   │   └── Settings.tsx             # User settings (protected)
│   │
│   ├── styles/                      # Global and component styles
│   │   ├── global.css               # Root vars, buttons, modals
│   │   ├── pages.css                # Page-specific styles
│   │   └── components.css           # Component styles
│   │
│   ├── utils/                       # Utility functions and services
│   │   ├── api.ts                   # 🆕 API service layer (8 endpoint groups)
│   │   └── collaboration.ts         # 🆕 Collaboration hooks
│   │
│   ├── App.tsx                      # Main app router
│   ├── main.tsx                     # Entry point
│   └── vite-env.d.ts               # Vite type definitions
│
├── .env.local                       # 🆕 Local dev environment variables
├── .env.staging                     # 🆕 Staging environment variables
├── .env.production                  # 🆕 Production environment variables
├── netlify.toml                     # 🆕 Netlify deployment config
├── vercel.json                      # 🆕 Vercel deployment config
├── vite.config.ts                   # Vite build configuration
├── tsconfig.json                    # TypeScript configuration (bundler mode)
├── package.json                     # Dependencies & scripts
│
├── dist/                            # Production build output
│   ├── index.html
│   └── assets/                      # Optimized JS/CSS bundles
│
├── README.md                        # Main project documentation
├── DEPLOYMENT.md                    # 🆕 Deployment & backend guide
├── ADVANCED_FEATURES.md             # 🆕 Advanced features guide
└── PROJECT_STRUCTURE.md             # This file

```

---

## Key Files by Purpose

### 🔐 Authentication & Context
| File | Purpose | Lines |
|------|---------|-------|
| `src/context/AuthContext.tsx` | User login, registration, profile management | ~200 |
| `src/pages/Login.tsx` | Login form with validation | ~120 |
| `src/pages/Register.tsx` | Registration form | ~140 |
| `src/components/Sidebar.tsx` | Shows current user, navigation | ~180 |

### 📊 Projects & Tasks
| File | Purpose | Lines |
|------|---------|-------|
| `src/context/ProjectContext.tsx` | Project/task CRUD, state management | ~250 |
| `src/pages/Dashboard.tsx` | Project overview and management | ~200 |
| `src/pages/ProjectBoard.tsx` | Kanban board with drag-drop | ~300 |
| `src/components/ProjectCard.tsx` | Individual project card | ~100 |
| `src/components/Column.tsx` | Kanban column with tasks | ~120 |
| `src/components/TaskCard.tsx` | Individual task display | ~140 |
| `src/components/TaskModal.tsx` | Task detail/edit modal | ~280 |

### 📈 Analytics & Reporting
| File | Purpose | Lines |
|------|---------|-------|
| `src/pages/Analytics.tsx` | Performance metrics, charts | ~200 |
| `src/utils/api.ts` | analyticsAPI endpoint group | ~50 |

### 🔔 Notifications (NEW)
| File | Purpose | Lines |
|------|---------|-------|
| `src/context/NotificationContext.tsx` | Notification state management | ~180 |
| `src/components/NotificationCenter.tsx` | Dropdown notification UI | ~220 |
| `src/utils/api.ts` | notificationsAPI endpoint group | ~40 |

### 👥 Team Collaboration (NEW)
| File | Purpose | Lines |
|------|---------|-------|
| `src/utils/collaboration.ts` | 4 custom hooks for collaboration | ~300 |
| `src/components/TeamCollaboration.tsx` | Presence indicators | ~180 |
| `src/components/ActivityFeed.tsx` | Activity log display | ~140 |
| `src/utils/api.ts` | collaborationAPI endpoint group | ~50 |

### 🌐 API Integration (NEW)
| File | Purpose | Lines |
|------|---------|-------|
| `src/utils/api.ts` | Complete API abstraction layer | ~450 |
| | 8 endpoint groups, 30+ endpoints | |
| | Request/response handling, WebSocket | |

### 🚀 Deployment (NEW)
| File | Purpose |
|------|---------|
| `vercel.json` | Vercel build and deployment configuration |
| `netlify.toml` | Netlify build, redirects, and headers |
| `.env.local` | Local development API URL |
| `.env.staging` | Staging API URL |
| `.env.production` | Production API URL |

### 📚 Documentation (NEW)
| File | Purpose | Size |
|------|---------|------|
| `DEPLOYMENT.md` | Backend setup, Vercel/Netlify deployment | 400+ lines |
| `ADVANCED_FEATURES.md` | Guide for all advanced features | 350+ lines |
| `PROJECT_STRUCTURE.md` | This file - project organization | |

### ⚙️ Configuration
| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite build tool configuration |
| `tsconfig.json` | TypeScript compiler options (bundler mode) |
| `package.json` | Dependencies, build scripts |

---

## Component Relationships

### Component Tree Structure

```
App (Router)
├── Landing (public)
├── Login (public)
├── Register (public)
├── Dashboard (protected)
│   ├── Navbar
│   ├── Sidebar
│   └── ProjectCard[] (reusable)
├── ProjectBoard (protected)
│   ├── Navbar
│   ├── Sidebar
│   └── Column[]
│       └── TaskCard[]
│           └── TaskModal (modal)
├── Analytics (protected)
│   ├── Navbar
│   └── Sidebar
├── Settings (protected)
│   ├── Navbar
│   └── Sidebar
└── NotificationCenter (global, appears everywhere protected)
```

### Context Provider Hierarchy

```
main.tsx
└── AuthProvider
    └── ProjectProvider
        └── NotificationProvider
            └── App (all routes)
```

This means all components have access to:
- Authentication state (`useAuth()`)
- Project/task state (`useProjects()`)
- Notifications (`useNotifications()`)

---

## Data Flow Architecture

### User Authentication Flow
```
Login Form
    ↓
AuthContext.login()
    ↓
API: POST /auth/login
    ↓
localStorage: save user
    ↓
Redirect to Dashboard
    ↓
ProtectedRoute checks auth
```

### Project/Task Management Flow
```
Dashboard/ProjectBoard
    ↓
useProjects() hook
    ↓
ProjectContext state
    ↓
localStorage: projects
    ↓
API calls to backend
```

### Notification Flow
```
Event Occurs (task assigned, etc.)
    ↓
addNotification() called
    ↓
NotificationContext updated
    ↓
NotificationCenter re-renders
    ↓
Browser notification (optional)
    ↓
localStorage persists
```

### Collaboration Flow
```
usePresence() / useActivityLog() / useCollaborativeEdit()
    ↓
localStorage (current implementation)
    ↓
WebSocket subscription (when backend ready)
    ↓
Real-time updates via API
```

---

## Key Technologies

| Category | Technology | Version |
|----------|-----------|---------|
| Framework | React | 18.2.0 |
| Language | TypeScript | 5.2.2 |
| Build Tool | Vite | 5.4.21 |
| Routing | React Router | 6.20.0 |
| CSS | CSS 3 (Grid/Flexbox) | Native |
| State | Context API | Native |
| Storage | localStorage | Browser API |
| Real-time | WebSocket (placeholder) | - |

---

## Development Scripts

```bash
# Start development server (localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run tsc

# Linting (with available linters)
npm run lint
```

---

## Environment Variables

### Development (.env.local)
```
VITE_REACT_APP_API_URL=http://localhost:3000/api
```

### Staging (.env.staging)
```
VITE_REACT_APP_API_URL=https://staging-api.example.com/api
```

### Production (.env.production)
```
VITE_REACT_APP_API_URL=https://api.example.com/api
```

---

## File Statistics

| Category | Count | Total Lines |
|----------|-------|------------|
| Pages | 7 | ~1,200 |
| Components | 9 | ~1,400 |
| Context Providers | 3 | ~600 |
| Utility Files | 2 | ~750 |
| Style Files | 3 | ~1,200 |
| Config Files | 5 | ~200 |
| **Total** | **29** | **~5,350** |

---

## Build Output (Production)

```
dist/
├── index.html (0.50 kB / 0.33 kB gzipped)
├── assets/
│   ├── index-KQfm6bGO.css (16.84 kB / 3.63 kB gzipped)
│   └── index-BkEVmzi_.js (197.66 kB / 60.74 kB gzipped)
└── (Total: 215 kB / 64.70 kB gzipped)
```

---

## Feature Roadmap

### ✅ Completed
- ✅ User authentication (login, register, profile)
- ✅ Project management (create, read, update, delete)
- ✅ Task management (CRUD, status updates)
- ✅ Kanban board with drag-and-drop
- ✅ Analytics dashboard
- ✅ Dark/light mode
- ✅ Search and filtering
- ✅ Comments on tasks
- ✅ Notifications system
- ✅ Team presence tracking
- ✅ Activity logging
- ✅ API service layer
- ✅ Deployment configurations

### 🔄 In Progress / Planned
- 🔄 Backend API implementation
- 🔄 WebSocket for real-time features
- 🔄 Production deployment (Vercel/Netlify)
- 🔄 Team member invitations
- 🔄 File attachments
- 🔄 Email notifications
- 🔄 Advanced reporting

---

## Common Tasks

### Adding a New Page
1. Create file in `src/pages/NewPage.tsx`
2. Define component with React Router
3. Add route to `src/App.tsx`
4. Add navigation link to `src/components/Sidebar.tsx` if needed
5. Add styles to `src/styles/pages.css`

### Adding a New Component
1. Create file in `src/components/NewComponent.tsx`
2. Define reusable component
3. Add styles to `src/styles/components.css`
4. Import and use in pages

### Using Context
```tsx
import { useAuth } from '@/context/AuthContext'
import { useProjects } from '@/context/ProjectContext'
import { useNotifications } from '@/context/NotificationContext'

const MyComponent = () => {
  const { user, login } = useAuth()
  const { projects, createProject } = useProjects()
  const { notifications, addNotification } = useNotifications()
  
  // Use the state and methods
}
```

### Calling the API
```tsx
import { authAPI, projectsAPI, tasksAPI } from '@/utils/api'

// Register
await authAPI.register({ email, password, name })

// Get projects
const projects = await projectsAPI.getAll()

// Create task
await tasksAPI.create(projectId, taskData)
```

---

## Error Handling

Each module has built-in error handling:

- **AuthContext**: Stores error messages in state
- **ProjectContext**: Catches and logs errors, provides fallbacks
- **NotificationContext**: Persists to localStorage for recovery
- **API Service**: try-catch wrappers, detailed logging
- **Collaboration Hooks**: WebSocket error handling, reconnection logic

---

## Performance Optimizations

1. **Code Splitting**: Lazy-loaded routes via React Router
2. **CSS**: Minified and optimized by Vite (3.63 kB gzipped)
3. **JavaScript**: Tree-shaken and minified (60.74 kB gzipped)
4. **LocalStorage**: Efficient data persistence
5. **Component Memoization**: Optimized re-renders
6. **Bundle Analysis**: 197.66 kB total (reasonable for feature-rich app)

---

## Debugging Tips

### Check Application State
- Open DevTools → Application tab → LocalStorage
- Keys: `user`, `projects`, `notifications`, `activities`

### Monitor API Calls
- Open DevTools → Network tab
- Filter by XHR/Fetch requests
- Check payload in Request/Response tabs

### Inspect Component State
- Install React Developer Tools extension
- Open DevTools → Components tab
- Select component to see state and props

### Check WebSocket Connection
- Open DevTools → Network tab
- Filter by WS (WebSocket)
- Monitor messages in Messages tab

---

## File Import Reference

```tsx
// Context hooks
import { useAuth } from '@/context/AuthContext'
import { useProjects } from '@/context/ProjectContext'
import { useNotifications } from '@/context/NotificationContext'

// Collaboration hooks
import { 
  usePresence, 
  useCollaborativeEdit, 
  useActivityLog, 
  useTeamChat 
} from '@/utils/collaboration'

// API services
import { 
  authAPI, 
  projectsAPI, 
  tasksAPI, 
  commentsAPI,
  notificationsAPI,
  analyticsAPI,
  searchAPI,
  collaborationAPI
} from '@/utils/api'

// Components
import { Sidebar } from '@/components/Sidebar'
import { Navbar } from '@/components/Navbar'
import { ProjectCard } from '@/components/ProjectCard'
import { Column } from '@/components/Column'
import { TaskCard } from '@/components/TaskCard'
import { TaskModal } from '@/components/TaskModal'
import { NotificationCenter } from '@/components/NotificationCenter'
import { TeamCollaboration } from '@/components/TeamCollaboration'
import { ActivityFeed } from '@/components/ActivityFeed'
```

---

**Happy coding! 🎉**

For detailed information on specific features, see:
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment and backend integration
- [ADVANCED_FEATURES.md](ADVANCED_FEATURES.md) - Advanced collaboration features
- [README.md](README.md) - General project overview
