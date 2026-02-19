import { jsx as _jsx } from "react/jsx-runtime";
import React, { createContext, useState, useContext } from 'react';
const ProjectContext = createContext(undefined);
export const ProjectProvider = ({ children }) => {
    const [projects, setProjects] = useState([]);
    const [currentProject, setCurrentProject] = useState(null);
    React.useEffect(() => {
        const storedProjects = localStorage.getItem('projects');
        if (storedProjects) {
            setProjects(JSON.parse(storedProjects));
        }
    }, []);
    const saveProjects = (updatedProjects) => {
        setProjects(updatedProjects);
        localStorage.setItem('projects', JSON.stringify(updatedProjects));
    };
    const createProject = (name, description, deadline, teamMembers) => {
        const newProject = {
            id: Date.now().toString(),
            name,
            description,
            deadline,
            teamMembers,
            tasks: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        const updatedProjects = [...projects, newProject];
        saveProjects(updatedProjects);
        setCurrentProject(newProject);
    };
    const addTask = (projectId, taskData) => {
        const updatedProjects = projects.map(project => {
            if (project.id === projectId) {
                const newTask = {
                    ...taskData,
                    id: Date.now().toString(),
                    comments: [],
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                };
                return {
                    ...project,
                    tasks: [...project.tasks, newTask],
                    updatedAt: new Date().toISOString(),
                };
            }
            return project;
        });
        saveProjects(updatedProjects);
        if (currentProject?.id === projectId) {
            setCurrentProject(updatedProjects.find(p => p.id === projectId) || null);
        }
    };
    const updateTask = (projectId, taskId, updates) => {
        const updatedProjects = projects.map(project => {
            if (project.id === projectId) {
                return {
                    ...project,
                    tasks: project.tasks.map(task => task.id === taskId
                        ? { ...task, ...updates, updatedAt: new Date().toISOString() }
                        : task),
                    updatedAt: new Date().toISOString(),
                };
            }
            return project;
        });
        saveProjects(updatedProjects);
        if (currentProject?.id === projectId) {
            setCurrentProject(updatedProjects.find(p => p.id === projectId) || null);
        }
    };
    const deleteTask = (projectId, taskId) => {
        const updatedProjects = projects.map(project => {
            if (project.id === projectId) {
                return {
                    ...project,
                    tasks: project.tasks.filter(task => task.id !== taskId),
                    updatedAt: new Date().toISOString(),
                };
            }
            return project;
        });
        saveProjects(updatedProjects);
        if (currentProject?.id === projectId) {
            setCurrentProject(updatedProjects.find(p => p.id === projectId) || null);
        }
    };
    const moveTask = (projectId, taskId, newStatus) => {
        updateTask(projectId, taskId, { status: newStatus });
    };
    const addComment = (projectId, taskId, content, author) => {
        const updatedProjects = projects.map(project => {
            if (project.id === projectId) {
                return {
                    ...project,
                    tasks: project.tasks.map(task => {
                        if (task.id === taskId) {
                            const newComment = {
                                id: Date.now().toString(),
                                author,
                                content,
                                createdAt: new Date().toISOString(),
                            };
                            return {
                                ...task,
                                comments: [...task.comments, newComment],
                                updatedAt: new Date().toISOString(),
                            };
                        }
                        return task;
                    }),
                    updatedAt: new Date().toISOString(),
                };
            }
            return project;
        });
        saveProjects(updatedProjects);
        if (currentProject?.id === projectId) {
            setCurrentProject(updatedProjects.find(p => p.id === projectId) || null);
        }
    };
    const getTaskStats = (projectId) => {
        const project = projects.find(p => p.id === projectId);
        if (!project) {
            return { total: 0, completed: 0, overdue: 0, inProgress: 0 };
        }
        const now = new Date();
        const stats = {
            total: project.tasks.length,
            completed: project.tasks.filter(t => t.status === 'completed').length,
            overdue: project.tasks.filter(t => t.status !== 'completed' && new Date(t.dueDate) < now).length,
            inProgress: project.tasks.filter(t => t.status === 'in-progress').length,
        };
        return stats;
    };
    return (_jsx(ProjectContext.Provider, { value: {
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
        }, children: children }));
};
export const useProjects = () => {
    const context = useContext(ProjectContext);
    if (!context) {
        throw new Error('useProjects must be used within ProjectProvider');
    }
    return context;
};
