import React, { useState } from 'react'
import { Task } from '../context/ProjectContext'
import '../styles/components.css'

interface TaskModalProps {
  task: Task
  projectId: string
  teamMembers: string[]
  onClose: () => void
  onUpdate: (updates: Partial<Task>) => void
  onDelete: () => void
}

const TaskModal: React.FC<TaskModalProps> = ({
  task,
  teamMembers,
  onClose,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [editedTask, setEditedTask] = useState(task)

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (newComment.trim()) {
      onUpdate({
        comments: [
          ...task.comments,
          {
            id: Date.now().toString(),
            author: 'You',
            content: newComment,
            createdAt: new Date().toISOString(),
          },
        ],
      })
      setNewComment('')
    }
  }

  const handleUpdateTask = (e: React.FormEvent) => {
    e.preventDefault()
    onUpdate(editedTask)
    setIsEditing(false)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal task-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{task.title}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {!isEditing ? (
            <>
              <div className="task-details">
                <section>
                  <h3>Description</h3>
                  <p>{task.description || 'No description'}</p>
                </section>

                <section>
                  <h3>Details</h3>
                  <div className="details-grid">
                    <div>
                      <label>Priority</label>
                      <p>{task.priority}</p>
                    </div>
                    <div>
                      <label>Status</label>
                      <p>{task.status}</p>
                    </div>
                    <div>
                      <label>Due Date</label>
                      <p>{task.dueDate || 'Not set'}</p>
                    </div>
                    <div>
                      <label>Assigned To</label>
                      <p>{task.assignedTo || 'Unassigned'}</p>
                    </div>
                  </div>
                </section>

                {task.tags.length > 0 && (
                  <section>
                    <h3>Tags</h3>
                    <div className="tags">
                      {task.tags.map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                      ))}
                    </div>
                  </section>
                )}

                <section>
                  <h3>Comments ({task.comments.length})</h3>
                  <div className="comments-section">
                    {task.comments.length === 0 ? (
                      <p>No comments</p>
                    ) : (
                      task.comments.map(comment => (
                        <div key={comment.id} className="comment">
                          <strong>{comment.author}</strong>
                          <p>{comment.content}</p>
                          <small>{new Date(comment.createdAt).toLocaleString()}</small>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={handleAddComment} className="add-comment-form">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment..."
                    />
                    <button type="submit" className="btn btn-small btn-primary">
                      Post
                    </button>
                  </form>
                </section>
              </div>
            </>
          ) : (
            <form onSubmit={handleUpdateTask} className="edit-task-form">
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={editedTask.title}
                  onChange={(e) => setEditedTask({...editedTask, title: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={editedTask.description}
                  onChange={(e) => setEditedTask({...editedTask, description: e.target.value})}
                  rows={3}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Priority</label>
                  <select
                    value={editedTask.priority}
                    onChange={(e) => setEditedTask({...editedTask, priority: e.target.value as any})}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Assign To</label>
                  <select
                    value={editedTask.assignedTo}
                    onChange={(e) => setEditedTask({...editedTask, assignedTo: e.target.value})}
                  >
                    <option value="">Unassigned</option>
                    {teamMembers.map(member => (
                      <option key={member} value={member}>{member}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  value={editedTask.dueDate}
                  onChange={(e) => setEditedTask({...editedTask, dueDate: e.target.value})}
                />
              </div>
            </form>
          )}
        </div>

        <div className="modal-footer">
          {!isEditing && (
            <button className="btn btn-secondary" onClick={() => setIsEditing(true)}>
              ✏️ Edit
            </button>
          )}
          {isEditing && (
            <>
              <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleUpdateTask}>
                Save Changes
              </button>
            </>
          )}
          <button className="btn btn-danger" onClick={onDelete}>
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskModal
