import React from 'react'
import { Task } from '../context/ProjectContext'
import '../styles/components.css'

interface TaskCardProps {
  task: Task
  onDragOverChange: (id: string | null) => void
  isDraggedOver: boolean
  onClick: () => void
  onDelete: () => void
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onDragOverChange,
  isDraggedOver,
  onClick,
  onDelete,
}) => {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('taskId', task.id)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    onDragOverChange(task.id)
  }

  const handleDragLeave = () => {
    onDragOverChange(null)
  }

  const priorityColor = {
    low: '#28a745',
    medium: '#ffc107',
    high: '#dc3545',
  }

  return (
    <div
      className={`task-card ${isDraggedOver ? 'drag-over' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={onClick}
    >
      <div className="task-header">
        <h4>{task.title}</h4>
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
        >
          ✕
        </button>
      </div>

      {task.description && (
        <p className="task-description">{task.description.substring(0, 50)}...</p>
      )}

      <div className="task-meta">
        <span
          className="priority-badge"
          style={{ backgroundColor: priorityColor[task.priority] }}
        >
          {task.priority}
        </span>

        {task.dueDate && (
          <span className="due-date">📅 {task.dueDate}</span>
        )}
      </div>

      {task.assignedTo && (
        <p className="assigned-to">👤 {task.assignedTo}</p>
      )}

      {task.tags.length > 0 && (
        <div className="tags">
          {task.tags.map(tag => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="task-footer">
        <span className="comment-count">💬 {task.comments.length}</span>
      </div>
    </div>
  )
}

export default TaskCard
