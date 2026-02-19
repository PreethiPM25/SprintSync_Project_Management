import React, { useState } from 'react'
import '../styles/components.css'

export interface Activity {
  id: string
  type: 'task-created' | 'task-updated' | 'task-completed' | 'comment-added' | 'member-joined'
  user: string
  description: string
  timestamp: string
  metadata?: any
}

interface ActivityFeedProps {
  activities: Activity[]
  maxItems?: number
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities, maxItems = 10 }) => {
  const [expandAll, setExpandAll] = useState(false)
  const displayedActivities = expandAll ? activities : activities.slice(0, maxItems)

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'task-created':
        return '➕'
      case 'task-updated':
        return '✏️'
      case 'task-completed':
        return '✅'
      case 'comment-added':
        return '💬'
      case 'member-joined':
        return '👋'
      default:
        return '📌'
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'task-created':
        return '#2563eb'
      case 'task-completed':
        return '#16a34a'
      case 'comment-added':
        return '#f59e0b'
      case 'member-joined':
        return '#8b5cf6'
      default:
        return '#6b7280'
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="activity-feed">
      <h3>Activity Feed</h3>

      {activities.length === 0 ? (
        <p className="empty-activity">No activities yet</p>
      ) : (
        <>
          <ul className="activity-list">
            {displayedActivities.map(activity => (
              <li key={activity.id} className="activity-item">
                <span
                  className="activity-icon"
                  style={{ color: getActivityColor(activity.type) }}
                >
                  {getActivityIcon(activity.type)}
                </span>
                <div className="activity-content">
                  <p className="activity-description">
                    <strong>{activity.user}</strong> {activity.description}
                  </p>
                  <time className="activity-time">{formatTime(activity.timestamp)}</time>
                </div>
              </li>
            ))}
          </ul>

          {activities.length > maxItems && !expandAll && (
            <button className="btn-expand" onClick={() => setExpandAll(true)}>
              View {activities.length - maxItems} more activities
            </button>
          )}

          {expandAll && activities.length > maxItems && (
            <button className="btn-expand" onClick={() => setExpandAll(false)}>
              Show less
            </button>
          )}
        </>
      )}
    </div>
  )
}

export default ActivityFeed
