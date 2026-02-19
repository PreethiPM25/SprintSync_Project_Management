import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import TaskCard from './TaskCard';
import '../styles/components.css';
const Column = ({ title, tasks, color, onTaskClick, onDropTask, onDeleteTask, }) => {
    const [dragOverTaskId, setDragOverTaskId] = React.useState(null);
    const handleDragOver = (e) => {
        e.preventDefault();
    };
    const handleDrop = (e) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData('taskId');
        if (taskId) {
            onDropTask(taskId);
            setDragOverTaskId(null);
        }
    };
    return (_jsxs("div", { className: "column", onDragOver: handleDragOver, onDrop: handleDrop, style: { borderTopColor: color }, children: [_jsxs("div", { className: "column-header", style: { backgroundColor: color }, children: [_jsx("h3", { children: title }), _jsx("span", { className: "task-count", children: tasks.length })] }), _jsx("div", { className: "tasks-container", children: tasks.length === 0 ? (_jsx("div", { className: "empty-column", children: _jsx("p", { children: "No tasks" }) })) : (tasks.map(task => (_jsx(TaskCard, { task: task, onDragOverChange: setDragOverTaskId, isDraggedOver: dragOverTaskId === task.id, onClick: () => onTaskClick(task), onDelete: () => onDeleteTask(task.id) }, task.id)))) })] }));
};
export default Column;
