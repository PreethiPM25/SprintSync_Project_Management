import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProjects } from '../context/ProjectContext'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import ProjectCard from '../components/ProjectCard'
import '../styles/pages.css'

const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const { projects, createProject, getTaskStats } = useProjects()
  useAuth()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    deadline: '',
    teamMembers: '',
  })

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault()
    createProject(
      formData.name,
      formData.description,
      formData.deadline,
      formData.teamMembers.split(',').map(m => m.trim()).filter(m => m)
    )
    setFormData({ name: '', description: '', deadline: '', teamMembers: '' })
    setShowCreateModal(false)
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <div className="dashboard-content">
          <h1>Dashboard</h1>

          {/* Summary Cards */}
          <div className="summary-cards">
            <div className="card">
              <h3>{projects.length}</h3>
              <p>Total Projects</p>
            </div>
            <div className="card">
              <h3>
                {projects.reduce((acc, p) => acc + p.tasks.length, 0)}
              </h3>
              <p>Total Tasks</p>
            </div>
            <div className="card">
              <h3>
                {projects.reduce((acc, p) => acc + getTaskStats(p.id).completed, 0)}
              </h3>
              <p>Completed Tasks</p>
            </div>
            <div className="card">
              <h3>
                {projects.reduce((acc, p) => acc + getTaskStats(p.id).overdue, 0)}
              </h3>
              <p>Overdue Tasks</p>
            </div>
          </div>

          {/* Projects Section */}
          <section className="projects-section">
            <div className="section-header">
              <h2>Projects</h2>
              <button 
                className="btn btn-primary"
                onClick={() => setShowCreateModal(true)}
              >
                + Create Project
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="empty-state">
                <p>No projects yet. Create one to get started!</p>
              </div>
            ) : (
              <div className="projects-grid">
                {projects.map(project => (
                  <ProjectCard 
                    key={project.id} 
                    project={project}
                    onOpen={() => navigate(`/project/${project.id}`)}
                    stats={getTaskStats(project.id)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Project</h2>
            <form onSubmit={handleCreateProject}>
              <div className="form-group">
                <label>Project Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  placeholder="e.g., Website Redesign"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Project description..."
                  rows={3}
                />
              </div>
              <div className="form-group">
                <label>Deadline</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Team Members (comma-separated emails)</label>
                <input
                  type="text"
                  value={formData.teamMembers}
                  onChange={(e) => setFormData({...formData, teamMembers: e.target.value})}
                  placeholder="john@example.com, jane@example.com"
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
