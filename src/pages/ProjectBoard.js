import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Column from '../components/Column';
import TaskModal from '../components/TaskModal';
import '../styles/pages.css';
const ProjectBoard = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { projects, currentProject, setCurrentProject, addTask, updateTask, deleteTask, moveTask } = useProjects();
    const [selectedTask, setSelectedTask] = useState(null);
    const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPriority, setFilterPriority] = useState('all');
    const [filterAssignee, setFilterAssignee] = useState('all');
    React.useEffect(() => {
        const project = projects.find(p => p.id === id);
        if (project) {
            setCurrentProject(project);
        }
        else {
            navigate('/dashboard');
        }
    }, [id, projects]);
    if (!currentProject)
        return null;
    const columns = [
        { id: 'backlog', title: '📥 Backlog', color: '#6c757d' },
        { id: 'to-do', title: '🟡 To Do', color: '#ffc107' },
        { id: 'in-progress', title: '🔵 In Progress', color: '#0dcaf0' },
        { id: 'review', title: '🟣 Review', color: '#6f42c1' },
        { id: 'completed', title: '✅ Completed', color: '#198754' },
    ];
    const getFilteredTasks = (status) => {
        return currentProject.tasks
            .filter(task => task.status === status)
            .filter(task => task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            task.description.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(task => filterPriority === 'all' || task.priority === filterPriority)
            .filter(task => filterAssignee === 'all' || task.assignedTo === filterAssignee);
    };
    return (_jsxs("div", { className: "dashboard-container", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "main-content", children: [_jsx(Navbar, {}), _jsxs("div", { className: "project-board-content", children: [_jsxs("div", { className: "board-header", children: [_jsx("h1", { children: currentProject.name }), _jsx("p", { children: currentProject.description })] }), _jsxs("div", { className: "filter-bar", children: [_jsx("input", { type: "text", placeholder: "Search tasks...", value: searchTerm, onChange: (e) => setSearchTerm(e.target.value), className: "search-input" }), _jsxs("select", { value: filterPriority, onChange: (e) => setFilterPriority(e.target.value), children: [_jsx("option", { value: "all", children: "All Priorities" }), _jsx("option", { value: "low", children: "Low" }), _jsx("option", { value: "medium", children: "Medium" }), _jsx("option", { value: "high", children: "High" })] }), _jsxs("select", { value: filterAssignee, onChange: (e) => setFilterAssignee(e.target.value), children: [_jsx("option", { value: "all", children: "All Members" }), currentProject.teamMembers.map(member => (_jsx("option", { value: member, children: member }, member)))] }), _jsx("button", { className: "btn btn-primary", onClick: () => setShowCreateTaskModal(true), children: "+ Add Task" })] }), _jsx("div", { className: "kanban-board", children: columns.map(column => (_jsx(Column, { title: column.title, status: column.id, tasks: getFilteredTasks(column.id), color: column.color, onTaskClick: setSelectedTask, onDropTask: (taskId) => moveTask(currentProject.id, taskId, column.id), onDeleteTask: (taskId) => deleteTask(currentProject.id, taskId) }, column.id))) })] })] }), selectedTask && (_jsx(TaskModal, { task: selectedTask, projectId: currentProject.id, teamMembers: currentProject.teamMembers, onClose: () => setSelectedTask(null), onUpdate: (updates) => updateTask(currentProject.id, selectedTask.id, updates), onDelete: () => {
                    deleteTask(currentProject.id, selectedTask.id);
                    setSelectedTask(null);
                } })), showCreateTaskModal && (_jsx("div", { className: "modal-overlay", onClick: () => setShowCreateTaskModal(false), children: _jsxs("div", { className: "modal", onClick: (e) => e.stopPropagation(), children: [_jsx("h2", { children: "Create New Task" }), _jsxs("form", { onSubmit: (e) => {
                                e.preventDefault();
                                const formData = new FormData(e.currentTarget);
                                addTask(currentProject.id, {
                                    title: formData.get('title'),
                                    description: formData.get('description'),
                                    priority: formData.get('priority'),
                                    status: 'backlog',
                                    dueDate: formData.get('dueDate'),
                                    assignedTo: formData.get('assignedTo'),
                                    tags: formData.get('tags').split(',').map(t => t.trim()).filter(t => t),
                                });
                                setShowCreateTaskModal(false);
                            }, children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Task Title" }), _jsx("input", { type: "text", name: "title", required: true, placeholder: "Enter task title" })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Description" }), _jsx("textarea", { name: "description", placeholder: "Task description...", rows: 3 })] }), _jsxs("div", { className: "form-row", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Priority" }), _jsxs("select", { name: "priority", defaultValue: "medium", children: [_jsx("option", { value: "low", children: "Low" }), _jsx("option", { value: "medium", children: "Medium" }), _jsx("option", { value: "high", children: "High" })] })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Due Date" }), _jsx("input", { type: "date", name: "dueDate" })] })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Assign To" }), _jsxs("select", { name: "assignedTo", defaultValue: "", children: [_jsx("option", { value: "", children: "Unassigned" }), currentProject.teamMembers.map(member => (_jsx("option", { value: member, children: member }, member)))] })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Tags (comma-separated)" }), _jsx("input", { type: "text", name: "tags", placeholder: "e.g., bug, feature, urgent" })] }), _jsxs("div", { className: "form-actions", children: [_jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => setShowCreateTaskModal(false), children: "Cancel" }), _jsx("button", { type: "submit", className: "btn btn-primary", children: "Create Task" })] })] })] }) }))] }));
};
export default ProjectBoard;
