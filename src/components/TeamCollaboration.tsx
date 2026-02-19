import React, { useState, useEffect } from 'react'
import { usePresence, UserPresence } from '../utils/collaboration'
import '../styles/components.css'

interface TeamCollaborationProps {
  projectId: string
  currentUserId: string
  currentUserName: string
}

const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F']

export const TeamCollaboration: React.FC<TeamCollaborationProps> = ({
  projectId,
  currentUserId,
  currentUserName,
}) => {
  const { users, updatePresence } = usePresence(projectId)
  const [expandedUser, setExpandedUser] = useState<string | null>(null)

  useEffect(() => {
    // Update current user's presence
    const currentUser: UserPresence = {
      userId: currentUserId,
      name: currentUserName,
      email: `${currentUserId}@example.com`,
      isOnline: true,
      lastActive: new Date().toISOString(),
      color: colors[parseInt(currentUserId) % colors.length],
    }
    updatePresence(currentUser)
  }, [currentUserId, currentUserName])

  const onlineUsers = users.filter(u => u.isOnline)

  return (
    <div className="team-collaboration-widget">
      <div className="collaboration-header">
        <h4>Team Members Online</h4>
        <span className="online-count">{onlineUsers.length}</span>
      </div>

      <div className="presence-avatars">
        {onlineUsers.map(user => (
          <div key={user.userId} className="presence-wrapper">
            <div
              className="presence-avatar"
              style={{ backgroundColor: user.color }}
              onClick={() => setExpandedUser(expandedUser === user.userId ? null : user.userId)}
              title={user.name}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="presence-indicator online"></div>

            {expandedUser === user.userId && (
              <div className="presence-details">
                <p className="user-name">{user.name}</p>
                {user.currentTask && <p className="user-task">Editing: {user.currentTask}</p>}
                <small>Last active: {new Date(user.lastActive).toLocaleTimeString()}</small>
              </div>
            )}
          </div>
        ))}
      </div>

      {onlineUsers.length === 0 && (
        <p className="no-collaborators">No other team members online</p>
      )}
    </div>
  )
}

export default TeamCollaboration
