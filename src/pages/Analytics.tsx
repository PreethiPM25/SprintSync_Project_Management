import React from 'react'
import { useParams } from 'react-router-dom'
import { useProjects } from '../context/ProjectContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import '../styles/pages.css'

const Analytics: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { projects, getTaskStats } = useProjects()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return <div>Project not found</div>
  }

  const stats = getTaskStats(id!)
  const tasksByPriority = {
    low: project.tasks.filter(t => t.priority === 'low').length,
    medium: project.tasks.filter(t => t.priority === 'medium').length,
    high: project.tasks.filter(t => t.priority === 'high').length,
  }

  const tasksByStatus = {
    backlog: project.tasks.filter(t => t.status === 'backlog').length,
    'to-do': project.tasks.filter(t => t.status === 'to-do').length,
    'in-progress': project.tasks.filter(t => t.status === 'in-progress').length,
    review: project.tasks.filter(t => t.status === 'review').length,
    completed: project.tasks.filter(t => t.status === 'completed').length,
  }

  const completionPercentage = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100)

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <div className="analytics-content">
          <h1>{project.name} - Analytics</h1>

          {/* Key Metrics */}
          <div className="metrics-grid">
            <div className="metric-card">
              <h3>Total Tasks</h3>
              <p className="metric-value">{stats.total}</p>
            </div>
            <div className="metric-card">
              <h3>Completed</h3>
              <p className="metric-value">{stats.completed}</p>
            </div>
            <div className="metric-card">
              <h3>In Progress</h3>
              <p className="metric-value">{stats.inProgress}</p>
            </div>
            <div className="metric-card">
              <h3>Overdue</h3>
              <p className="metric-value" style={{ color: stats.overdue > 0 ? '#dc3545' : '#198754' }}>
                {stats.overdue}
              </p>
            </div>
            <div className="metric-card">
              <h3>Completion</h3>
              <p className="metric-value">{completionPercentage}%</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${completionPercentage}%` }}></div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="charts-section">
            <div className="chart-container">
              <h3>Tasks by Priority</h3>
              <div className="chart-bars">
                <div className="bar-group">
                  <div className="bar-label">Low</div>
                  <div className="bar" style={{ height: `${(tasksByPriority.low / stats.total) * 100}%`, backgroundColor: '#28a745' }}>
                    {tasksByPriority.low}
                  </div>
                </div>
                <div className="bar-group">
                  <div className="bar-label">Medium</div>
                  <div className="bar" style={{ height: `${(tasksByPriority.medium / stats.total) * 100}%`, backgroundColor: '#ffc107' }}>
                    {tasksByPriority.medium}
                  </div>
                </div>
                <div className="bar-group">
                  <div className="bar-label">High</div>
                  <div className="bar" style={{ height: `${(tasksByPriority.high / stats.total) * 100}%`, backgroundColor: '#dc3545' }}>
                    {tasksByPriority.high}
                  </div>
                </div>
              </div>
            </div>

            <div className="chart-container">
              <h3>Tasks by Status</h3>
              <div className="status-breakdown">
                {Object.entries(tasksByStatus).map(([status, count]) => (
                  <div key={status} className="status-item">
                    <div className="status-label">{status}</div>
                    <div className="status-value">{count}</div>
                    <div className="status-percentage">
                      {((count / stats.total) * 100).toFixed(0)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Team Performance */}
          <div className="team-section">
            <h3>Team Members</h3>
            <div className="team-list">
              {project.teamMembers.map(member => {
                const memberTasks = project.tasks.filter(t => t.assignedTo === member)
                const memberCompleted = memberTasks.filter(t => t.status === 'completed').length
                return (
                  <div key={member} className="team-member">
                    <h4>{member}</h4>
                    <p>Assigned: {memberTasks.length} | Completed: {memberCompleted}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
