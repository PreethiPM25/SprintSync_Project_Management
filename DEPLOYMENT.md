# SprintSync - Deployment & Backend Integration Guide 🚀

## Table of Contents
1. [Backend API Integration](#backend-api-integration)
2. [Deployment to Vercel](#deployment-to-vercel)
3. [Deployment to Netlify](#deployment-to-netlify)
4. [Environment Configuration](#environment-configuration)
5. [Advanced Features](#advanced-features)
6. [Backend API Specification](#backend-api-specification)
7. [Troubleshooting](#troubleshooting)

---

## Backend API Integration

### Overview
SprintSync includes a complete API service layer (`src/utils/api.ts`) that abstracts all backend communications. The app currently uses LocalStorage for data persistence but is fully prepared for backend integration.

### API Service Layer Structure

The API service provides endpoints for:
- **Authentication** - register, login, logout, profile management
- **Projects** - CRUD operations, team member management
- **Tasks** - task creation, updates, status changes
- **Comments** - task comments and discussions
- **Notifications** - real-time notification management
- **Analytics** - project statistics and performance metrics
- **Collaboration** - real-time editing and presence detection

### Connecting to Your Backend

#### Step 1: Update Environment Variables

Update your `.env.production` file with your backend API URL:

```bash
REACT_APP_API_URL=https://your-api.example.com/api
REACT_APP_ENV=production
```

#### Step 2: Implement Backend Endpoints

Your backend should implement the following endpoints:

```
POST   /auth/register                      # User registration
POST   /auth/login                         # User login
POST   /auth/logout                        # User logout
GET    /auth/me                            # Get current user
PUT    /auth/profile                       # Update profile
PUT    /auth/password                      # Change password

GET    /projects                           # List all projects
GET    /projects/:projectId                # Get project details
POST   /projects                           # Create new project
PUT    /projects/:projectId                # Update project
DELETE /projects/:projectId                # Delete project
POST   /projects/:projectId/members        # Add team member
DELETE /projects/:projectId/members/:userId # Remove team member

GET    /projects/:projectId/tasks          # List project tasks
GET    /projects/:projectId/tasks/:taskId  # Get task details
POST   /projects/:projectId/tasks          # Create task
PUT    /projects/:projectId/tasks/:taskId  # Update task
DELETE /projects/:projectId/tasks/:taskId  # Delete task
PUT    /projects/:projectId/tasks/:taskId/status # Update task status

GET    /projects/:projectId/tasks/:taskId/comments     # Get comments
POST   /projects/:projectId/tasks/:taskId/comments     # Add comment
DELETE /projects/:projectId/tasks/:taskId/comments/:id # Delete comment

GET    /notifications                      # Get all notifications
PUT    /notifications/:id/read             # Mark as read
PUT    /notifications/read-all             # Mark all as read
DELETE /notifications/:id                  # Delete notification

GET    /projects/:projectId/analytics/stats         # Project stats
GET    /projects/:projectId/analytics/distribution # Task distribution
GET    /projects/:projectId/analytics/team         # Team performance

GET    /projects/:projectId/search?q=query # Search tasks
GET    /search?q=query                     # Search projects
```

#### Step 3: WebSocket Setup for Real-time Features

For real-time notifications and collaboration, implement WebSocket endpoints:

```
WS /notifications/ws?token=<jwt-token>           # Notifications
WS /projects/:projectId/collaborate?token=<jwt>  # Collaboration
```

### Example Backend Response Format

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "123",
      "name": "John Doe",
      "email": "john@example.com"
    }
  },
  "message": "Success"
}
```

---

## Deployment to Vercel

### Prerequisites
- Vercel account (https://vercel.com)
- GitHub repository with SprintSync code
- Backend API endpoints ready

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: SprintSync project"
git remote add origin https://github.com/your-username/sprintsync.git
git push -u origin main
```

### Step 2: Deploy to Vercel

**Option A: Via Vercel Dashboard**

1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect your Vite configuration
5. Add environment variables in Settings:
   - `REACT_APP_API_URL`: Your backend API URL
6. Click "Deploy"

**Option B: Via Vercel CLI**

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Step 3: Configure Environment Variables

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add the following:
   - `REACT_APP_API_URL=https://your-api.example.com/api`
   - `REACT_APP_ENV=production`

### Step 4: Custom Domain (Optional)

1. In Vercel Dashboard, go to "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions

### Post-Deployment

- Your app is now live at `https://your-app.vercel.app`
- Vercel automatically deploys on every push to main
- Create preview deployments by pushing to feature branches

---

## Deployment to Netlify

### Prerequisites
- Netlify account (https://netlify.com)
- GitHub repository with SprintSync code
- Backend API endpoints ready

### Step 1: Connect GitHub Repository

1. Go to https://app.netlify.com
2. Click "New site from Git"
3. Select GitHub
4. Authorize Netlify to access your repositories
5. Select your SprintSync repository

### Step 2: Configure Build Settings

Netlify will auto-detect your settings from `netlify.toml`:

**Build Command:** `npm run build`
**Publish Directory:** `dist`

### Step 3: Set Environment Variables

1. In Netlify Dashboard, go to Site Settings → Build & Deploy → Environment
2. Add environment variables:
   - `REACT_APP_API_URL=https://your-api.example.com/api`
   - `REACT_APP_ENV=production`

### Step 4: Deploy

Click "Deploy site" - Netlify will build and deploy automatically.

### Step 5: Custom Domain

1. Go to Domain Settings
2. Add custom domain
3. Configure DNS records as instructed

### Continuous Deployment

- Automatic deployments on every push to main
- Preview deployments for pull requests
- Automatic rollbacks available

---

## Environment Configuration

### Development

```bash
# .env.local
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_ENV=development
```

Run: `npm run dev`

### Staging

```bash
# .env.staging
REACT_APP_API_URL=https://staging-api.example.com/api
REACT_APP_ENV=staging
```

### Production

```bash
# .env.production
REACT_APP_API_URL=https://api.example.com/api
REACT_APP_ENV=production
```

Build: `npm run build`

---

## Advanced Features

### 1. Real-time Notifications

The app includes `NotificationProvider` for real-time notifications:

```tsx
import { useNotifications } from './context/NotificationContext'

const MyComponent = () => {
  const { addNotification, notifications } = useNotifications()

  const handleTaskCreate = () => {
    addNotification({
      type: 'task-created',
      title: 'New Task',
      message: 'Task has been created successfully',
    })
  }
}
```

### 2. Team Collaboration

Track team member presence and concurrent editing:

```tsx
import { usePresence } from './utils/collaboration'

const MyComponent = () => {
  const { users, updatePresence } = usePresence(projectId)
  // Real-time presence indicators
}
```

### 3. Activity Tracking

Monitor all project activities:

```tsx
import { useActivityLog } from './utils/collaboration'

const MyComponent = () => {
  const { logActivity, activities } = useActivityLog(projectId)
  logActivity('task-created', 'Created new task')
}
```

### 4. Team Chat

Integrated team messaging:

```tsx
import { useTeamChat } from './utils/collaboration'

const MyComponent = () => {
  const { messages, sendMessage } = useTeamChat(projectId)
  sendMessage('Hello team!', userName)
}
```

---

## Backend API Specification

### Authentication Endpoints

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password"
}

Response:
{
  "success": true,
  "data": {
    "user": { "id": "123", "name": "John Doe", "email": "john@example.com" },
    "token": "jwt_token_here"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure_password"
}

Response:
{
  "success": true,
  "data": {
    "user": { "id": "123", "name": "John Doe", "email": "john@example.com" },
    "token": "jwt_token_here"
  }
}
```

### Project Endpoints

#### Create Project
```
POST /projects
Authorization: Bearer token
Content-Type: application/json

{
  "name": "Project Name",
  "description": "Project description",
  "deadline": "2024-12-31",
  "teamMembers": ["member1@example.com", "member2@example.com"]
}

Response:
{
  "success": true,
  "data": {
    "id": "proj_123",
    "name": "Project Name",
    "description": "Project description",
    "deadline": "2024-12-31",
    "teamMembers": ["user_1", "user_2"],
    "tasks": [],
    "createdAt": "2024-02-19T10:00:00Z",
    "updatedAt": "2024-02-19T10:00:00Z"
  }
}
```

### Task Endpoints

#### Create Task
```
POST /projects/:projectId/tasks
Authorization: Bearer token
Content-Type: application/json

{
  "title": "Task Title",
  "description": "Task description",
  "priority": "high",
  "status": "backlog",
  "dueDate": "2024-03-01",
  "assignedTo": "user_id",
  "tags": ["feature", "urgent"]
}

Response:
{
  "success": true,
  "data": {
    "id": "task_123",
    "title": "Task Title",
    "description": "Task description",
    "priority": "high",
    "status": "backlog",
    "dueDate": "2024-03-01",
    "assignedTo": "user_id",
    "tags": ["feature", "urgent"],
    "comments": [],
    "createdAt": "2024-02-19T10:00:00Z",
    "updatedAt": "2024-02-19T10:00:00Z"
  }
}
```

---

## Troubleshooting

### Common Issues

#### 1. CORS Errors
**Problem:** API requests blocked by CORS
**Solution:**
```javascript
// Backend should include these headers
Access-Control-Allow-Origin: https://your-app.vercel.app
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```

#### 2. 404 on Deployment
**Problem:** Refresh returns 404
**Solution:** Already configured in `netlify.toml` and `vercel.json`

#### 3. Slow API Responses
**Solution:**
- Add API caching in context
- Implement pagination for list endpoints
- Use CDN for static assets

#### 4. Real-time Not Working
**Problem:** WebSocket connection fails
**Solution:**
- Ensure backend supports WebSocket
- Check token is valid
- Verify firewall doesn't block WS connections

### Performance Optimization

1. **Code Splitting:**
   - Vite automatically handles this
   - Lazy load routes with React Router

2. **Image Optimization:**
   - Use SVGs for icons
   - Compress images before uploading

3. **Bundle Size:**
   ```bash
   npm run build --analyze
   ```

4. **Caching Strategy:**
   ```javascript
   // In context, implement request caching
   const cache = new Map()
   ```

---

## Security Best Practices

1. **API Keys:**
   - Never commit API keys
   - Use environment variables
   - Rotate keys regularly

2. **JWT Tokens:**
   - Store in httpOnly cookies (production)
   - Add refresh token mechanism
   - Implement token expiration

3. **HTTPS:**
   - Always use HTTPS in production
   - Auto-configured by Vercel/Netlify

4. **Input Validation:**
   - Validate on frontend
   - Always validate on backend
   - Sanitize user input

5. **CORS Setup:**
   - Whitelist specific domains
   - Don't use wildcard (`*`) in production

---

## Support & Resources

- **Vercel Docs:** https://vercel.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **React Docs:** https://react.dev
- **Vite Docs:** https://vitejs.dev

---

**Happy deploying! 🚀**
