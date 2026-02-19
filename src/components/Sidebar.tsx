import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/components.css'

const Sidebar: React.FC = () => {
  const { user } = useAuth()

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>🚀 SprintSync</h1>
      </div>

      <nav className="sidebar-nav">
        <Link to="/dashboard" className="nav-link">
          <span>📊</span> Dashboard
        </Link>
        <Link to="/settings" className="nav-link">
          <span>⚙️</span> Settings
        </Link>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <p>{user?.name}</p>
          <small>{user?.email}</small>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
