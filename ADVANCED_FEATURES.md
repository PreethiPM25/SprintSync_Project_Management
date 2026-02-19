# SprintSync - Advanced Features Guide 🎯

## Overview

SprintSync includes several advanced collaborative features that make it suitable for real team environments. This guide explains how to use and extend these features.

---

## Table of Contents
1. [Real-time Notifications](#real-time-notifications)
2. [Team Collaboration & Presence](#team-collaboration--presence)
3. [Activity Tracking](#activity-tracking)
4. [Team Chat](#team-chat)
5. [Collaborative Editing](#collaborative-editing)
6. [WebSocket Integration](#websocket-integration)

---

## Real-time Notifications

### Overview
The notification system provides real-time alerts for important events in your projects.

### Notification Types
- **Task Assigned** - When a task is assigned to you
- **Deadline Approaching** - When a task deadline is near
- **Task Completed** - When team members complete tasks
- **Comment Added** - When others comment on your tasks
- **Team Joined** - When new members join the project

### Usage

```tsx
import { useNotifications } from '@/context/NotificationContext'

const MyComponent = () => {
  const { 
    notifications, 
    unreadCount, 
    addNotification,
    markAsRead,
    deleteNotification 
  } = useNotifications()

  // Add a notification
  const handleTaskAssignment = () => {
    addNotification({
      type: 'task-assigned',
      title: 'Task Assigned',
      message: 'You have been assigned: "Update UI Components"',
      data: { taskId: '123' }
    })
  }

  // Mark as read
  const handleRead = (id: string) => {
    markAsRead(id)
  }

  // Delete notification
  const handleDelete = (id: string) => {
    deleteNotification(id)
  }

  return (
    <div>
      <h2>Notifications ({unreadCount})</h2>
      {notifications.map(notif => (
        <div key={notif.id}>
          <h4>{notif.title}</h4>
          <p>{notif.message}</p>
          <button onClick={() => handleRead(notif.id)}>Mark as Read</button>
          <button onClick={() => handleDelete(notif.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}
```

### NotificationCenter Component

A pre-built notification center component is available:

```tsx
import { NotificationCenter } from '@/components/NotificationCenter'

export default function App() {
  return (
    <div>
      <NotificationCenter />
      {/* Rest of your app */}
    </div>
  )
}
```

---

## Team Collaboration & Presence

### Overview
See which team members are online, what they're working on, and collaborate in real-time.

### Usage

```tsx
import { usePresence } from '@/utils/collaboration'
import { TeamCollaboration } from '@/components/TeamCollaboration'

// Option 1: Use the pre-built component
<TeamCollaboration 
  projectId={projectId}
  currentUserId={userId}
  currentUserName={userName}
/>

// Option 2: Use the hook directly
const MyComponent = () => {
  const { users, isConnected, updatePresence, removeUser } = usePresence(projectId)

  useEffect(() => {
    // Update your presence
    updatePresence({
      userId: currentUserId,
      name: currentUserName,
      email: currentUserEmail,
      currentTask: 'Editing task #123',
      isOnline: true,
      lastActive: new Date().toISOString(),
      color: '#FF6B6B',
    })

    // Cleanup on unmount
    return () => removeUser(currentUserId)
  }, [projectId])

  return (
    <div>
      <h3>Team Online: {users.filter(u => u.isOnline).length}</h3>
      {users.map(user => (
        <div key={user.userId}>
          <p>{user.name} - {user.isOnline ? 'Online' : 'Offline'}</p>
          {user.currentTask && <p>Working on: {user.currentTask}</p>}
        </div>
      ))}
    </div>
  )
}
```

### Features
- Real-time presence indicators
- See what each user is working on
- Last active timestamp
- Color-coded avatars
- Online/offline status

---

## Activity Tracking

### Overview
Track all changes, comments, and activities in your projects.

### Usage

```tsx
import { useActivityLog } from '@/utils/collaboration'
import { ActivityFeed } from '@/components/ActivityFeed'

const MyComponent = () => {
  const { logActivity, activities, getActivityHistory } = useActivityLog(projectId)

  // Log an activity
  const handleTaskCreate = (task) => {
    logActivity('task-created', `Created new task: "${task.title}"`, {
      taskId: task.id,
      priority: task.priority,
    })
  }

  const handleTaskComplete = (task) => {
    logActivity('task-completed', `Completed task: "${task.title}"`, {
      taskId: task.id,
    })
  }

  const handleComment = (comment) => {
    logActivity('comment-added', `Added comment to task`, {
      commentId: comment.id,
      taskId: comment.taskId,
    })
  }

  return (
    <div>
      {/* Display activity feed */}
      <ActivityFeed activities={activities} maxItems={10} />
    </div>
  )
}
```

### Activity Types
- `task-created` - A new task was created
- `task-updated` - Task was modified
- `task-completed` - Task was marked complete
- `comment-added` - Comment on a task
- `member-joined` - New member added to project

### ActivityFeed Component

Display activities with automatic formatting:

```tsx
import { ActivityFeed, Activity } from '@/components/ActivityFeed'

const activities: Activity[] = [
  {
    id: '1',
    type: 'task-created',
    user: 'John Doe',
    description: 'created a new task: Update UI',
    timestamp: new Date().toISOString(),
  },
  // ... more activities
]

<ActivityFeed activities={activities} maxItems={20} />
```

---

## Team Chat

### Overview
Built-in team messaging for collaboration on tasks.

### Usage

```tsx
import { useTeamChat } from '@/utils/collaboration'

const ChatComponent = () => {
  const { messages, isConnected, sendMessage } = useTeamChat(projectId)
  const [inputText, setInputText] = React.useState('')

  const handleSendMessage = () => {
    if (inputText.trim()) {
      sendMessage(inputText, currentUserName)
      setInputText('')
    }
  }

  return (
    <div className="chat">
      <div className="messages">
        {messages.map(msg => (
          <div key={msg.id} className="message">
            <strong>{msg.author}:</strong> {msg.text}
            <small>{new Date(msg.timestamp).toLocaleTimeString()}</small>
          </div>
        ))}
      </div>
      <div className="input">
        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Type a message..."
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  )
}
```

### Features
- Real-time message delivery
- Persistent message history
- User identification
- Timestamps
- Read receipts (optional backend feature)

---

## Collaborative Editing

### Overview
Allow multiple users to edit the same task simultaneously with conflict resolution.

### Usage

```tsx
import { useCollaborativeEdit } from '@/utils/collaboration'

const TaskEditModal = ({ taskId }) => {
  const { acquireLock, releaseLock, isLockedByOther, broadcastChange } = 
    useCollaborativeEdit(taskId)
  const [isEditing, setIsEditing] = React.useState(false)

  const handleEditStart = () => {
    acquireLock(currentUserId, currentUserName)
    setIsEditing(true)
  }

  const handleEditEnd = () => {
    releaseLock()
    setIsEditing(false)
  }

  const handleFieldChange = (field: string, value: string) => {
    // Broadcast change for real-time sync
    broadcastChange({
      field,
      value,
      userId: currentUserId,
      timestamp: Date.now(),
    })
  }

  const lockedBy = isLockedByOther(currentUserId)

  return (
    <div>
      {lockedBy && (
        <p className="warning">
          This task is being edited by another user
        </p>
      )}
      <button 
        onClick={handleEditStart} 
        disabled={lockedBy}
      >
        Edit Task
      </button>
      {isEditing && (
        <form>
          <input
            onChange={(e) => handleFieldChange('title', e.target.value)}
            disabled={lockedBy}
          />
          <button onClick={handleEditEnd}>Done</button>
        </form>
      )}
    </div>
  )
}
```

### Features
- Prevents simultaneous edits by different users
- Locks propagate in real-time
- Conflict-free document state
- Change broadcasting
- Lock timeout handling

---

## WebSocket Integration

### Overview
For production, WebSocket connections enable true real-time features.

### Server Setup Example (Node.js + Socket.io)

```javascript
// Backend example
const io = require('socket.io')(server)

// Namespace for notifications
io.of('/notifications').on('connection', (socket) => {
  socket.on('subscribe', (userId) => {
    socket.join(userId)
  })

  // Broadcast notification
  socket.on('notify', (userId, notification) => {
    io.of('/notifications').to(userId).emit('notification', notification)
  })
})

// Namespace for project collaboration
io.of('/projects').on('connection', (socket) => {
  socket.on('join-project', (projectId) => {
    socket.join(projectId)
  })

  socket.on('task-update', (projectId, taskId, update) => {
    socket.to(projectId).emit('task-updated', taskId, update)
  })

  socket.on('presence', (projectId, userPresence) => {
    socket.to(projectId).emit('user-presence', userPresence)
  })
})
```

### Frontend WebSocket Usage

```tsx
// The API layer already includes WebSocket helpers
import { notificationsAPI, collaborationAPI } from '@/utils/api'

// Subscribe to notifications
const handleNotificationSubscription = () => {
  const ws = notificationsAPI.subscribeToWebSocket((data) => {
    console.log('New notification:', data)
    addNotification(data)
  })

  return () => ws.close()
}

// Subscribe to project collaboration
const handleCollaborationSubscription = () => {
  const ws = collaborationAPI.subscribeToProject(projectId, (data) => {
    console.log('Update from collaborator:', data)
    // Handle real-time updates
  })

  return () => ws.close()
}
```

---

## Best Practices

### 1. Performance
- Limit notification history to last 100 items
- Implement virtual scrolling for large activity feeds
- Use debouncing for presence updates
- Clear WebSocket listeners on unmount

### 2. Data Persistence
- Notifications stored in localStorage
- Activity logs persist across sessions
- Messages backed up to backend
- Sync on app startup

### 3. Error Handling
```tsx
const { notifications } = useNotifications()

React.useEffect(() => {
  try {
    // Your code
  } catch (error) {
    addNotification({
      type: 'error',
      title: 'Error',
      message: error.message,
    })
  }
}, [])
```

### 4. Security
- Validate all WebSocket messages on server
- Authenticate before broadcasting
- Sanitize user input
- Implement rate limiting
- Use secure WebSocket (WSS) in production

---

## Examples

### Complete Collaboration Setup

```tsx
import React, { useEffect } from 'react'
import { useNotifications } from '@/context/NotificationContext'
import { usePresence } from '@/utils/collaboration'
import { useActivityLog } from '@/utils/collaboration'
import { TeamCollaboration } from '@/components/TeamCollaboration'
import { ActivityFeed } from '@/components/ActivityFeed'
import { NotificationCenter } from '@/components/NotificationCenter'

export const CollaborativeProjectBoard = ({ projectId, userId, userName }) => {
  const { addNotification } = useNotifications()
  const { updatePresence } = usePresence(projectId)
  const { logActivity, activities } = useActivityLog(projectId)

  useEffect(() => {
    // Initialize collaboration
    updatePresence({
      userId,
      name: userName,
      email: `${userId}@company.com`,
      isOnline: true,
      lastActive: new Date().toISOString(),
      currentTask: 'Viewing project',
      color: '#2563eb',
    })

    return () => {
      updatePresence({
        userId,
        name: userName,
        email: `${userId}@company.com`,
        isOnline: false,
        lastActive: new Date().toISOString(),
        color: '#2563eb',
      })
    }
  }, [projectId, userId, userName])

  return (
    <div className="collaborative-board">
      <NotificationCenter />
      
      <div className="sidebar">
        <TeamCollaboration 
          projectId={projectId} 
          currentUserId={userId}
          currentUserName={userName}
        />
        
        <ActivityFeed activities={activities} maxItems={15} />
      </div>

      <div className="main-content">
        {/* Your Kanban board here */}
      </div>
    </div>
  )
}
```

---

## Support

For questions or issues with advanced features:
1. Check the component source code in `src/components/`
2. Review the hook implementations in `src/utils/`
3. Check DEPLOYMENT.md for backend setup
4. See API documentation in `src/utils/api.ts`

---

**Master advanced collaboration with SprintSync! 🎯**
