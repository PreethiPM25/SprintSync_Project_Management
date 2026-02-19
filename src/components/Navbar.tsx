import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/components.css'

const Navbar: React.FC = () => {
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)

  const notifications = [
    { id: 1, message: 'Task assigned to you', time: '2 mins ago' },
    { id: 2, message: 'Project deadline approaching', time: '1 hour ago' },
    { id: 3, message: 'Task completed', time: '3 hours ago' },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>Welcome to SprintSync</h2>
      </div>

      <div className="navbar-right">
        <div className="notification-container">
          <button 
            className="notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔
            <span className="notification-badge">{notifications.length}</span>
          </button>

          {showNotifications && (
            <div className="notification-panel">
              <h3>Notifications</h3>
              {notifications.map(notif => (
                <div key={notif.id} className="notification-item">
                  <p>{notif.message}</p>
                  <small>{notif.time}</small>
                </div>
              ))}
            </div>
          )}
        </div>

        <button 
          className="btn btn-secondary-small"
          onClick={() => navigate('/settings')}
        >
          ⚙️ Settings
        </button>
      </div>
    </nav>
  )
}

export default Navbar
