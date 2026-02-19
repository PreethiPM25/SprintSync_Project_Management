import React from 'react'
import { useNotifications, Notification } from '../context/NotificationContext'
import '../styles/components.css'

interface NotificationItemProps {
  notification: Notification
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onMarkAsRead,
  onDelete,
}) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'task-assigned':
        return '📝'
      case 'deadline-approaching':
        return '⏰'
      case 'task-completed':
        return '✅'
      case 'comment-added':
        return '💬'
      case 'team-joined':
        return '👥'
      default:
        return '🔔'
    }
  }

  return (
    <div className={`notification-item ${notification.read ? 'read' : 'unread'}`}>
      <div className="notification-icon">{getIcon(notification.type)}</div>
      <div className="notification-content">
        <h4>{notification.title}</h4>
        <p>{notification.message}</p>
        <small>{new Date(notification.createdAt).toLocaleString()}</small>
      </div>
      <div className="notification-actions">
        {!notification.read && (
          <button
            className="action-btn"
            onClick={() => onMarkAsRead(notification.id)}
            title="Mark as read"
          >
            ✓
          </button>
        )}
        <button
          className="action-btn delete"
          onClick={() => onDelete(notification.id)}
          title="Delete"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export const NotificationCenter: React.FC = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification, clearAll } =
    useNotifications()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div className="notification-center">
      <button
        className="notification-bell"
        onClick={() => setIsOpen(!isOpen)}
        title="Notifications"
      >
        🔔
        {unreadCount > 0 && <span className="unread-badge">{unreadCount}</span>}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            <div className="header-actions">
              {unreadCount > 0 && (
                <button
                  className="btn-small"
                  onClick={markAllAsRead}
                  title="Mark all as read"
                >
                  Mark all as read
                </button>
              )}
              {notifications.length > 0 && (
                <button className="btn-small" onClick={clearAll} title="Clear all">
                  Clear all
                </button>
              )}
            </div>
          </div>

          <div className="notifications-list">
            {notifications.length === 0 ? (
              <div className="empty-notifications">
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map(notification => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={markAsRead}
                  onDelete={deleteNotification}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NotificationCenter
