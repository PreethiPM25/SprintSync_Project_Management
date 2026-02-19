import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { usePresence } from '../utils/collaboration';
import '../styles/components.css';
const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
export const TeamCollaboration = ({ projectId, currentUserId, currentUserName, }) => {
    const { users, updatePresence } = usePresence(projectId);
    const [expandedUser, setExpandedUser] = useState(null);
    useEffect(() => {
        // Update current user's presence
        const currentUser = {
            userId: currentUserId,
            name: currentUserName,
            email: `${currentUserId}@example.com`,
            isOnline: true,
            lastActive: new Date().toISOString(),
            color: colors[parseInt(currentUserId) % colors.length],
        };
        updatePresence(currentUser);
    }, [currentUserId, currentUserName]);
    const onlineUsers = users.filter(u => u.isOnline);
    return (_jsxs("div", { className: "team-collaboration-widget", children: [_jsxs("div", { className: "collaboration-header", children: [_jsx("h4", { children: "Team Members Online" }), _jsx("span", { className: "online-count", children: onlineUsers.length })] }), _jsx("div", { className: "presence-avatars", children: onlineUsers.map(user => (_jsxs("div", { className: "presence-wrapper", children: [_jsx("div", { className: "presence-avatar", style: { backgroundColor: user.color }, onClick: () => setExpandedUser(expandedUser === user.userId ? null : user.userId), title: user.name, children: user.name.charAt(0).toUpperCase() }), _jsx("div", { className: "presence-indicator online" }), expandedUser === user.userId && (_jsxs("div", { className: "presence-details", children: [_jsx("p", { className: "user-name", children: user.name }), user.currentTask && _jsxs("p", { className: "user-task", children: ["Editing: ", user.currentTask] }), _jsxs("small", { children: ["Last active: ", new Date(user.lastActive).toLocaleTimeString()] })] }))] }, user.userId))) }), onlineUsers.length === 0 && (_jsx("p", { className: "no-collaborators", children: "No other team members online" }))] }));
};
export default TeamCollaboration;
