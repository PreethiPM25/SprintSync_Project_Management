import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProjects, Task } from '../context/ProjectContext'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import Column from '../components/Column'
import TaskModal from '../components/TaskModal'
import '../styles/pages.css'

const ProjectBoard: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { projects, currentProject, setCurrentProject, addTask, updateTask, deleteTask, moveTask } = useProjects()
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPriority, setFilterPriority] = useState<'all' | 'low' | 'medium' | 'high'>('all')
  const [filterAssignee, setFilterAssignee] = useState('all')

  React.useEffect(() => {
    const project = projects.find(p => p.id === id)
    if (project) {
      setCurrentProject(project)
    } else {
      navigate('/dashboard')
    }
  }, [id, projects])

  if (!currentProject) return null

  const columns = [
    { id: 'backlog', title: '📥 Backlog', color: '#6c757d' },
    { id: 'to-do', title: '🟡 To Do', color: '#ffc107' },
    { id: 'in-progress', title: '🔵 In Progress', color: '#0dcaf0' },
    { id: 'review', title: '🟣 Review', color: '#6f42c1' },
    { id: 'completed', title: '✅ Completed', color: '#198754' },
  ] as const

  const getFilteredTasks = (status: string) => {
    return currentProject.tasks
      .filter(task => task.status === status)
      .filter(task => 
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(task => filterPriority === 'all' || task.priority === filterPriority)
      .filter(task => filterAssignee === 'all' || task.assignedTo === filterAssignee)
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <div className="project-board-content">
          <div className="board-header">
            <h1>{currentProject.name}</h1>
            <p>{currentProject.description}</p>
          </div>

          {/* Filter Bar */}
          <div className="filter-bar">
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value as any)}>
              <option value="all">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <select value={filterAssignee} onChange={(e) => setFilterAssignee(e.target.value)}>
              <option value="all">All Members</option>
              {currentProject.teamMembers.map(member => (
                <option key={member} value={member}>{member}</option>
              ))}
            </select>
            <button className="btn btn-primary" onClick={() => setShowCreateTaskModal(true)}>
              + Add Task
            </button>
          </div>

          {/* Kanban Board */}
          <div className="kanban-board">
            {columns.map(column => (
              <Column
                key={column.id}
                title={column.title}
                status={column.id as Task['status']}
                tasks={getFilteredTasks(column.id)}
                color={column.color}
                onTaskClick={setSelectedTask}
                onDropTask={(taskId) => moveTask(currentProject.id, taskId, column.id)}
                onDeleteTask={(taskId) => deleteTask(currentProject.id, taskId)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Task Details Modal */}
      {selectedTask && (
        <TaskModal
          task={selectedTask}
          projectId={currentProject.id}
          teamMembers={currentProject.teamMembers}
          onClose={() => setSelectedTask(null)}
          onUpdate={(updates) => updateTask(currentProject.id, selectedTask.id, updates)}
          onDelete={() => {
            deleteTask(currentProject.id, selectedTask.id)
            setSelectedTask(null)
          }}
        />
      )}

      {/* Create Task Modal */}
      {showCreateTaskModal && (
        <div className="modal-overlay" onClick={() => setShowCreateTaskModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Task</h2>
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.currentTarget)
              addTask(currentProject.id, {
                title: formData.get('title') as string,
                description: formData.get('description') as string,
                priority: formData.get('priority') as 'low' | 'medium' | 'high',
                status: 'backlog',
                dueDate: formData.get('dueDate') as string,
                assignedTo: formData.get('assignedTo') as string,
                tags: (formData.get('tags') as string).split(',').map(t => t.trim()).filter(t => t),
              })
              setShowCreateTaskModal(false)
            }}>
              <div className="form-group">
                <label>Task Title</label>
                <input type="text" name="title" required placeholder="Enter task title" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" placeholder="Task description..." rows={3} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Priority</label>
                  <select name="priority" defaultValue="medium">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input type="date" name="dueDate" />
                </div>
              </div>
              <div className="form-group">
                <label>Assign To</label>
                <select name="assignedTo" defaultValue="">
                  <option value="">Unassigned</option>
                  {currentProject.teamMembers.map(member => (
                    <option key={member} value={member}>{member}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Tags (comma-separated)</label>
                <input type="text" name="tags" placeholder="e.g., bug, feature, urgent" />
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreateTaskModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectBoard
