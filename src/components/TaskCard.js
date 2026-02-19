import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import '../styles/components.css';
const TaskCard = ({ task, onDragOverChange, isDraggedOver, onClick, onDelete, }) => {
    const handleDragStart = (e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('taskId', task.id);
    };
    const handleDragOver = (e) => {
        e.preventDefault();
        onDragOverChange(task.id);
    };
    const handleDragLeave = () => {
        onDragOverChange(null);
    };
    const priorityColor = {
        low: '#28a745',
        medium: '#ffc107',
        high: '#dc3545',
    };
    return (_jsxs("div", { className: `task-card ${isDraggedOver ? 'drag-over' : ''}`, draggable: true, onDragStart: handleDragStart, onDragOver: handleDragOver, onDragLeave: handleDragLeave, onClick: onClick, children: [_jsxs("div", { className: "task-header", children: [_jsx("h4", { children: task.title }), _jsx("button", { className: "delete-btn", onClick: (e) => {
                            e.stopPropagation();
                            onDelete();
                        }, children: "\u2715" })] }), task.description && (_jsxs("p", { className: "task-description", children: [task.description.substring(0, 50), "..."] })), _jsxs("div", { className: "task-meta", children: [_jsx("span", { className: "priority-badge", style: { backgroundColor: priorityColor[task.priority] }, children: task.priority }), task.dueDate && (_jsxs("span", { className: "due-date", children: ["\uD83D\uDCC5 ", task.dueDate] }))] }), task.assignedTo && (_jsxs("p", { className: "assigned-to", children: ["\uD83D\uDC64 ", task.assignedTo] })), task.tags.length > 0 && (_jsx("div", { className: "tags", children: task.tags.map(tag => (_jsxs("span", { className: "tag", children: ["#", tag] }, tag))) })), _jsx("div", { className: "task-footer", children: _jsxs("span", { className: "comment-count", children: ["\uD83D\uDCAC ", task.comments.length] }) })] }));
};
export default TaskCard;
