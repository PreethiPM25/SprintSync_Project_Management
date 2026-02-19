import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/pages.css';
const Analytics = () => {
    const { id } = useParams();
    const { projects, getTaskStats } = useProjects();
    const project = projects.find(p => p.id === id);
    if (!project) {
        return _jsx("div", { children: "Project not found" });
    }
    const stats = getTaskStats(id);
    const tasksByPriority = {
        low: project.tasks.filter(t => t.priority === 'low').length,
        medium: project.tasks.filter(t => t.priority === 'medium').length,
        high: project.tasks.filter(t => t.priority === 'high').length,
    };
    const tasksByStatus = {
        backlog: project.tasks.filter(t => t.status === 'backlog').length,
        'to-do': project.tasks.filter(t => t.status === 'to-do').length,
        'in-progress': project.tasks.filter(t => t.status === 'in-progress').length,
        review: project.tasks.filter(t => t.status === 'review').length,
        completed: project.tasks.filter(t => t.status === 'completed').length,
    };
    const completionPercentage = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);
    return (_jsxs("div", { className: "dashboard-container", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "main-content", children: [_jsx(Navbar, {}), _jsxs("div", { className: "analytics-content", children: [_jsxs("h1", { children: [project.name, " - Analytics"] }), _jsxs("div", { className: "metrics-grid", children: [_jsxs("div", { className: "metric-card", children: [_jsx("h3", { children: "Total Tasks" }), _jsx("p", { className: "metric-value", children: stats.total })] }), _jsxs("div", { className: "metric-card", children: [_jsx("h3", { children: "Completed" }), _jsx("p", { className: "metric-value", children: stats.completed })] }), _jsxs("div", { className: "metric-card", children: [_jsx("h3", { children: "In Progress" }), _jsx("p", { className: "metric-value", children: stats.inProgress })] }), _jsxs("div", { className: "metric-card", children: [_jsx("h3", { children: "Overdue" }), _jsx("p", { className: "metric-value", style: { color: stats.overdue > 0 ? '#dc3545' : '#198754' }, children: stats.overdue })] }), _jsxs("div", { className: "metric-card", children: [_jsx("h3", { children: "Completion" }), _jsxs("p", { className: "metric-value", children: [completionPercentage, "%"] }), _jsx("div", { className: "progress-bar", children: _jsx("div", { className: "progress-fill", style: { width: `${completionPercentage}%` } }) })] })] }), _jsxs("div", { className: "charts-section", children: [_jsxs("div", { className: "chart-container", children: [_jsx("h3", { children: "Tasks by Priority" }), _jsxs("div", { className: "chart-bars", children: [_jsxs("div", { className: "bar-group", children: [_jsx("div", { className: "bar-label", children: "Low" }), _jsx("div", { className: "bar", style: { height: `${(tasksByPriority.low / stats.total) * 100}%`, backgroundColor: '#28a745' }, children: tasksByPriority.low })] }), _jsxs("div", { className: "bar-group", children: [_jsx("div", { className: "bar-label", children: "Medium" }), _jsx("div", { className: "bar", style: { height: `${(tasksByPriority.medium / stats.total) * 100}%`, backgroundColor: '#ffc107' }, children: tasksByPriority.medium })] }), _jsxs("div", { className: "bar-group", children: [_jsx("div", { className: "bar-label", children: "High" }), _jsx("div", { className: "bar", style: { height: `${(tasksByPriority.high / stats.total) * 100}%`, backgroundColor: '#dc3545' }, children: tasksByPriority.high })] })] })] }), _jsxs("div", { className: "chart-container", children: [_jsx("h3", { children: "Tasks by Status" }), _jsx("div", { className: "status-breakdown", children: Object.entries(tasksByStatus).map(([status, count]) => (_jsxs("div", { className: "status-item", children: [_jsx("div", { className: "status-label", children: status }), _jsx("div", { className: "status-value", children: count }), _jsxs("div", { className: "status-percentage", children: [((count / stats.total) * 100).toFixed(0), "%"] })] }, status))) })] })] }), _jsxs("div", { className: "team-section", children: [_jsx("h3", { children: "Team Members" }), _jsx("div", { className: "team-list", children: project.teamMembers.map(member => {
                                            const memberTasks = project.tasks.filter(t => t.assignedTo === member);
                                            const memberCompleted = memberTasks.filter(t => t.status === 'completed').length;
                                            return (_jsxs("div", { className: "team-member", children: [_jsx("h4", { children: member }), _jsxs("p", { children: ["Assigned: ", memberTasks.length, " | Completed: ", memberCompleted] })] }, member));
                                        }) })] })] })] })] }));
};
export default Analytics;
