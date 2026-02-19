import React from 'react'
import { Project } from '../context/ProjectContext'
import '../styles/components.css'

interface ProjectCardProps {
  project: Project
  onOpen: () => void
  stats: {
    total: number
    completed: number
    overdue: number
    inProgress: number
  }
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpen, stats }) => {
  const progressPercentage = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100)

  return (
    <div className="project-card" onClick={onOpen}>
      <h3>{project.name}</h3>
      <p className="description">{project.description}</p>

      <div className="project-stats">
        <div className="stat">
          <span className="stat-label">Tasks</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Done</span>
          <span className="stat-value">{stats.completed}</span>
        </div>
        <div className="stat">
          <span className="stat-label">In Progress</span>
          <span className="stat-value">{stats.inProgress}</span>
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
      </div>
      <p className="progress-text">{progressPercentage}% Complete</p>

      {project.deadline && (
        <p className="deadline">📅 {project.deadline}</p>
      )}

      <div className="team-avatars">
        {project.teamMembers.slice(0, 3).map((member, idx) => (
          <span key={idx} className="avatar">{member.charAt(0).toUpperCase()}</span>
        ))}
        {project.teamMembers.length > 3 && (
          <span className="avatar extra">+{project.teamMembers.length - 3}</span>
        )}
      </div>
    </div>
  )
}

export default ProjectCard
