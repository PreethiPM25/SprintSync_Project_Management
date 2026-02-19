import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import '../styles/pages.css'

const Settings: React.FC = () => {
  const navigate = useNavigate()
  const { user, logout, updateProfile, changePassword } = useAuth()
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true')
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  })
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    setError('')
    try {
      await updateProfile(formData.name, formData.email)
      setMessage('Profile updated successfully!')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed')
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    setError('')

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    try {
      await changePassword(passwordData.oldPassword, passwordData.newPassword)
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' })
      setMessage('Password changed successfully!')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Password change failed')
    }
  }

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode)
    localStorage.setItem('darkMode', (!darkMode).toString())
    document.documentElement.classList.toggle('dark-mode')
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <div className="settings-content">
          <h1>Settings</h1>

          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}

          {/* Profile Settings */}
          <section className="settings-section">
            <h2>Profile Settings</h2>
            <form onSubmit={handleUpdateProfile} className="settings-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Your name"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your@email.com"
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Update Profile
              </button>
            </form>
          </section>

          {/* Change Password */}
          <section className="settings-section">
            <h2>Change Password</h2>
            <form onSubmit={handleChangePassword} className="settings-form">
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  value={passwordData.oldPassword}
                  onChange={(e) => setPasswordData({...passwordData, oldPassword: e.target.value})}
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  placeholder="••••••••"
                  required
                />
                <small>At least 8 characters</small>
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                  placeholder="••••••••"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Change Password
              </button>
            </form>
          </section>

          {/* Appearance */}
          <section className="settings-section">
            <h2>Appearance</h2>
            <div className="settings-toggle">
              <label>Dark Mode</label>
              <button 
                className={`toggle-btn ${darkMode ? 'active' : ''}`}
                onClick={handleToggleDarkMode}
              >
                {darkMode ? 'ON' : 'OFF'}
              </button>
            </div>
          </section>

          {/* Danger Zone */}
          <section className="settings-section danger-zone">
            <h2>Danger Zone</h2>
            <div className="danger-actions">
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Settings
