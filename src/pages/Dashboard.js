import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';
import '../styles/pages.css';
const Dashboard = () => {
    const navigate = useNavigate();
    const { projects, createProject, getTaskStats } = useProjects();
    useAuth();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        deadline: '',
        teamMembers: '',
    });
    const handleCreateProject = (e) => {
        e.preventDefault();
        createProject(formData.name, formData.description, formData.deadline, formData.teamMembers.split(',').map(m => m.trim()).filter(m => m));
        setFormData({ name: '', description: '', deadline: '', teamMembers: '' });
        setShowCreateModal(false);
    };
    return (_jsxs("div", { className: "dashboard-container", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "main-content", children: [_jsx(Navbar, {}), _jsxs("div", { className: "dashboard-content", children: [_jsx("h1", { children: "Dashboard" }), _jsxs("div", { className: "summary-cards", children: [_jsxs("div", { className: "card", children: [_jsx("h3", { children: projects.length }), _jsx("p", { children: "Total Projects" })] }), _jsxs("div", { className: "card", children: [_jsx("h3", { children: projects.reduce((acc, p) => acc + p.tasks.length, 0) }), _jsx("p", { children: "Total Tasks" })] }), _jsxs("div", { className: "card", children: [_jsx("h3", { children: projects.reduce((acc, p) => acc + getTaskStats(p.id).completed, 0) }), _jsx("p", { children: "Completed Tasks" })] }), _jsxs("div", { className: "card", children: [_jsx("h3", { children: projects.reduce((acc, p) => acc + getTaskStats(p.id).overdue, 0) }), _jsx("p", { children: "Overdue Tasks" })] })] }), _jsxs("section", { className: "projects-section", children: [_jsxs("div", { className: "section-header", children: [_jsx("h2", { children: "Projects" }), _jsx("button", { className: "btn btn-primary", onClick: () => setShowCreateModal(true), children: "+ Create Project" })] }), projects.length === 0 ? (_jsx("div", { className: "empty-state", children: _jsx("p", { children: "No projects yet. Create one to get started!" }) })) : (_jsx("div", { className: "projects-grid", children: projects.map(project => (_jsx(ProjectCard, { project: project, onOpen: () => navigate(`/project/${project.id}`), stats: getTaskStats(project.id) }, project.id))) }))] })] })] }), showCreateModal && (_jsx("div", { className: "modal-overlay", onClick: () => setShowCreateModal(false), children: _jsxs("div", { className: "modal", onClick: (e) => e.stopPropagation(), children: [_jsx("h2", { children: "Create New Project" }), _jsxs("form", { onSubmit: handleCreateProject, children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Project Name" }), _jsx("input", { type: "text", value: formData.name, onChange: (e) => setFormData({ ...formData, name: e.target.value }), required: true, placeholder: "e.g., Website Redesign" })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Description" }), _jsx("textarea", { value: formData.description, onChange: (e) => setFormData({ ...formData, description: e.target.value }), placeholder: "Project description...", rows: 3 })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Deadline" }), _jsx("input", { type: "date", value: formData.deadline, onChange: (e) => setFormData({ ...formData, deadline: e.target.value }) })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Team Members (comma-separated emails)" }), _jsx("input", { type: "text", value: formData.teamMembers, onChange: (e) => setFormData({ ...formData, teamMembers: e.target.value }), placeholder: "john@example.com, jane@example.com" })] }), _jsxs("div", { className: "form-actions", children: [_jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => setShowCreateModal(false), children: "Cancel" }), _jsx("button", { type: "submit", className: "btn btn-primary", children: "Create Project" })] })] })] }) }))] }));
};
export default Dashboard;
