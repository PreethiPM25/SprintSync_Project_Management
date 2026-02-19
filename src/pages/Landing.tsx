import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/pages.css'

const Landing: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="landing-container">
      <nav className="landing-nav">
        <div className="logo">
          <h1>SprintSync</h1>
        </div>
        <div className="nav-buttons">
          <button onClick={() => navigate('/login')} className="btn btn-secondary">
            Login
          </button>
          <button onClick={() => navigate('/register')} className="btn btn-primary">
            Get Started
          </button>
        </div>
      </nav>

      <main className="landing-main">
        <section className="hero">
          <h2>The Modern Project Management Platform</h2>
          <p>Manage projects, track tasks, and collaborate with your team - All in one place</p>
          <button onClick={() => navigate('/register')} className="btn btn-lg btn-primary">
            Start Free
          </button>
        </section>

        <section className="features">
          <h3>Why SprintSync?</h3>
          <div className="features-grid">
            <div className="feature-card">
              <h4>📊 Real-time Dashboard</h4>
              <p>Get instant insights into your projects with live analytics and status updates</p>
            </div>
            <div className="feature-card">
              <h4>🎯 Kanban Boards</h4>
              <p>Organize tasks with intuitive drag-and-drop Kanban boards</p>
            </div>
            <div className="feature-card">
              <h4>👥 Team Collaboration</h4>
              <p>Assign tasks, add comments, and stay connected with your team</p>
            </div>
            <div className="feature-card">
              <h4>📈 Analytics</h4>
              <p>Track performance with detailed charts and reports</p>
            </div>
            <div className="feature-card">
              <h4>🔔 Notifications</h4>
              <p>Never miss important updates with smart notifications</p>
            </div>
            <div className="feature-card">
              <h4>🎨 Dark Mode</h4>
              <p>Work comfortably with light or dark theme options</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Landing
