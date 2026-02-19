import React from 'react'
import { Task } from '../context/ProjectContext'
import TaskCard from './TaskCard'
import '../styles/components.css'

interface ColumnProps {
  title: string
  status: Task['status']
  tasks: Task[]
  color: string
  onTaskClick: (task: Task) => void
  onDropTask: (taskId: string) => void
  onDeleteTask: (taskId: string) => void
}

const Column: React.FC<ColumnProps> = ({
  title,
  tasks,
  color,
  onTaskClick,
  onDropTask,
  onDeleteTask,
}) => {
  const [dragOverTaskId, setDragOverTaskId] = React.useState<string | null>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData('taskId')
    if (taskId) {
      onDropTask(taskId)
      setDragOverTaskId(null)
    }
  }

  return (
    <div 
      className="column"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{ borderTopColor: color }}
    >
      <div className="column-header" style={{ backgroundColor: color }}>
        <h3>{title}</h3>
        <span className="task-count">{tasks.length}</span>
      </div>

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <div className="empty-column">
            <p>No tasks</p>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDragOverChange={setDragOverTaskId}
              isDraggedOver={dragOverTaskId === task.id}
              onClick={() => onTaskClick(task)}
              onDelete={() => onDeleteTask(task.id)}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Column
