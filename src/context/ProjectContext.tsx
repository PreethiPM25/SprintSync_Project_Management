import React, { createContext, useState, useContext, ReactNode } from 'react'

export interface Task {
  id: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  status: 'backlog' | 'to-do' | 'in-progress' | 'review' | 'completed'
  dueDate: string
  assignedTo: string
  tags: string[]
  comments: Comment[]
  createdAt: string
  updatedAt: string
}

export interface Comment {
  id: string
  author: string
  content: string
  createdAt: string
}

export interface Project {
  id: string
  name: string
  description: string
  deadline: string
  teamMembers: string[]
  tasks: Task[]
  createdAt: string
  updatedAt: string
}

interface ProjectContextType {
  projects: Project[]
  currentProject: Project | null
  setCurrentProject: (project: Project) => void
  createProject: (name: string, description: string, deadline: string, teamMembers: string[]) => void
  addTask: (projectId: string, task: Omit<Task, 'id' | 'comments' | 'createdAt' | 'updatedAt'>) => void
  updateTask: (projectId: string, taskId: string, updates: Partial<Task>) => void
  deleteTask: (projectId: string, taskId: string) => void
  moveTask: (projectId: string, taskId: string, newStatus: Task['status']) => void
  addComment: (projectId: string, taskId: string, content: string, author: string) => void
  getTaskStats: (projectId: string) => {
    total: number
    completed: number
    overdue: number
    inProgress: number
  }
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined)

export const ProjectProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([])
  const [currentProject, setCurrentProject] = useState<Project | null>(null)

  React.useEffect(() => {
    const storedProjects = localStorage.getItem('projects')
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects))
    }
  }, [])

  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects)
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
  }

  const createProject = (name: string, description: string, deadline: string, teamMembers: string[]) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name,
      description,
      deadline,
      teamMembers,
      tasks: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const updatedProjects = [...projects, newProject]
    saveProjects(updatedProjects)
    setCurrentProject(newProject)
  }

  const addTask = (projectId: string, taskData: Omit<Task, 'id' | 'comments' | 'createdAt' | 'updatedAt'>) => {
    const updatedProjects = projects.map(project => {
      if (project.id === projectId) {
        const newTask: Task = {
          ...taskData,
          id: Date.now().toString(),
          comments: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        return {
          ...project,
          tasks: [...project.tasks, newTask],
          updatedAt: new Date().toISOString(),
        }
      }
      return project
    })
    saveProjects(updatedProjects)
    if (currentProject?.id === projectId) {
      setCurrentProject(updatedProjects.find(p => p.id === projectId) || null)
    }
  }

  const updateTask = (projectId: string, taskId: string, updates: Partial<Task>) => {
    const updatedProjects = projects.map(project => {
      if (project.id === projectId) {
        return {
          ...project,
          tasks: project.tasks.map(task =>
            task.id === taskId
              ? { ...task, ...updates, updatedAt: new Date().toISOString() }
              : task
          ),
          updatedAt: new Date().toISOString(),
        }
      }
      return project
    })
    saveProjects(updatedProjects)
    if (currentProject?.id === projectId) {
      setCurrentProject(updatedProjects.find(p => p.id === projectId) || null)
    }
  }

  const deleteTask = (projectId: string, taskId: string) => {
    const updatedProjects = projects.map(project => {
      if (project.id === projectId) {
        return {
          ...project,
          tasks: project.tasks.filter(task => task.id !== taskId),
          updatedAt: new Date().toISOString(),
        }
      }
      return project
    })
    saveProjects(updatedProjects)
    if (currentProject?.id === projectId) {
      setCurrentProject(updatedProjects.find(p => p.id === projectId) || null)
    }
  }

  const moveTask = (projectId: string, taskId: string, newStatus: Task['status']) => {
    updateTask(projectId, taskId, { status: newStatus })
  }

  const addComment = (projectId: string, taskId: string, content: string, author: string) => {
    const updatedProjects = projects.map(project => {
      if (project.id === projectId) {
        return {
          ...project,
          tasks: project.tasks.map(task => {
            if (task.id === taskId) {
              const newComment: Comment = {
                id: Date.now().toString(),
                author,
                content,
                createdAt: new Date().toISOString(),
              }
              return {
                ...task,
                comments: [...task.comments, newComment],
                updatedAt: new Date().toISOString(),
              }
            }
            return task
          }),
          updatedAt: new Date().toISOString(),
        }
      }
      return project
    })
    saveProjects(updatedProjects)
    if (currentProject?.id === projectId) {
      setCurrentProject(updatedProjects.find(p => p.id === projectId) || null)
    }
  }

  const getTaskStats = (projectId: string) => {
    const project = projects.find(p => p.id === projectId)
    if (!project) {
      return { total: 0, completed: 0, overdue: 0, inProgress: 0 }
    }

    const now = new Date()
    const stats = {
      total: project.tasks.length,
      completed: project.tasks.filter(t => t.status === 'completed').length,
      overdue: project.tasks.filter(t => t.status !== 'completed' && new Date(t.dueDate) < now).length,
      inProgress: project.tasks.filter(t => t.status === 'in-progress').length,
    }
    return stats
  }

  return (
    <ProjectContext.Provider
      value={{
        projects,
        currentProject,
        setCurrentProject,
        createProject,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        addComment,
        getTaskStats,
      }}
    >
      {children}
    </ProjectContext.Provider>
  )
}

export const useProjects = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProjects must be used within ProjectProvider')
  }
  return context
}
