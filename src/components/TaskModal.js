import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import '../styles/components.css';
const TaskModal = ({ task, teamMembers, onClose, onUpdate, onDelete, }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [newComment, setNewComment] = useState('');
    const [editedTask, setEditedTask] = useState(task);
    const handleAddComment = (e) => {
        e.preventDefault();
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
            });
            setNewComment('');
        }
    };
    const handleUpdateTask = (e) => {
        e.preventDefault();
        onUpdate(editedTask);
        setIsEditing(false);
    };
    return (_jsx("div", { className: "modal-overlay", onClick: onClose, children: _jsxs("div", { className: "modal task-modal", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "modal-header", children: [_jsx("h2", { children: task.title }), _jsx("button", { className: "close-btn", onClick: onClose, children: "\u2715" })] }), _jsx("div", { className: "modal-body", children: !isEditing ? (_jsx(_Fragment, { children: _jsxs("div", { className: "task-details", children: [_jsxs("section", { children: [_jsx("h3", { children: "Description" }), _jsx("p", { children: task.description || 'No description' })] }), _jsxs("section", { children: [_jsx("h3", { children: "Details" }), _jsxs("div", { className: "details-grid", children: [_jsxs("div", { children: [_jsx("label", { children: "Priority" }), _jsx("p", { children: task.priority })] }), _jsxs("div", { children: [_jsx("label", { children: "Status" }), _jsx("p", { children: task.status })] }), _jsxs("div", { children: [_jsx("label", { children: "Due Date" }), _jsx("p", { children: task.dueDate || 'Not set' })] }), _jsxs("div", { children: [_jsx("label", { children: "Assigned To" }), _jsx("p", { children: task.assignedTo || 'Unassigned' })] })] })] }), task.tags.length > 0 && (_jsxs("section", { children: [_jsx("h3", { children: "Tags" }), _jsx("div", { className: "tags", children: task.tags.map(tag => (_jsxs("span", { className: "tag", children: ["#", tag] }, tag))) })] })), _jsxs("section", { children: [_jsxs("h3", { children: ["Comments (", task.comments.length, ")"] }), _jsx("div", { className: "comments-section", children: task.comments.length === 0 ? (_jsx("p", { children: "No comments" })) : (task.comments.map(comment => (_jsxs("div", { className: "comment", children: [_jsx("strong", { children: comment.author }), _jsx("p", { children: comment.content }), _jsx("small", { children: new Date(comment.createdAt).toLocaleString() })] }, comment.id)))) }), _jsxs("form", { onSubmit: handleAddComment, className: "add-comment-form", children: [_jsx("input", { type: "text", value: newComment, onChange: (e) => setNewComment(e.target.value), placeholder: "Add a comment..." }), _jsx("button", { type: "submit", className: "btn btn-small btn-primary", children: "Post" })] })] })] }) })) : (_jsxs("form", { onSubmit: handleUpdateTask, className: "edit-task-form", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Title" }), _jsx("input", { type: "text", value: editedTask.title, onChange: (e) => setEditedTask({ ...editedTask, title: e.target.value }), required: true })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Description" }), _jsx("textarea", { value: editedTask.description, onChange: (e) => setEditedTask({ ...editedTask, description: e.target.value }), rows: 3 })] }), _jsxs("div", { className: "form-row", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Priority" }), _jsxs("select", { value: editedTask.priority, onChange: (e) => setEditedTask({ ...editedTask, priority: e.target.value }), children: [_jsx("option", { value: "low", children: "Low" }), _jsx("option", { value: "medium", children: "Medium" }), _jsx("option", { value: "high", children: "High" })] })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Assign To" }), _jsxs("select", { value: editedTask.assignedTo, onChange: (e) => setEditedTask({ ...editedTask, assignedTo: e.target.value }), children: [_jsx("option", { value: "", children: "Unassigned" }), teamMembers.map(member => (_jsx("option", { value: member, children: member }, member)))] })] })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Due Date" }), _jsx("input", { type: "date", value: editedTask.dueDate, onChange: (e) => setEditedTask({ ...editedTask, dueDate: e.target.value }) })] })] })) }), _jsxs("div", { className: "modal-footer", children: [!isEditing && (_jsx("button", { className: "btn btn-secondary", onClick: () => setIsEditing(true), children: "\u270F\uFE0F Edit" })), isEditing && (_jsxs(_Fragment, { children: [_jsx("button", { className: "btn btn-secondary", onClick: () => setIsEditing(false), children: "Cancel" }), _jsx("button", { className: "btn btn-primary", onClick: handleUpdateTask, children: "Save Changes" })] })), _jsx("button", { className: "btn btn-danger", onClick: onDelete, children: "\uD83D\uDDD1\uFE0F Delete" })] })] }) }));
};
export default TaskModal;
