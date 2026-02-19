import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/components.css';
const Navbar = () => {
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const notifications = [
        { id: 1, message: 'Task assigned to you', time: '2 mins ago' },
        { id: 2, message: 'Project deadline approaching', time: '1 hour ago' },
        { id: 3, message: 'Task completed', time: '3 hours ago' },
    ];
    return (_jsxs("nav", { className: "navbar", children: [_jsx("div", { className: "navbar-left", children: _jsx("h2", { children: "Welcome to SprintSync" }) }), _jsxs("div", { className: "navbar-right", children: [_jsxs("div", { className: "notification-container", children: [_jsxs("button", { className: "notification-btn", onClick: () => setShowNotifications(!showNotifications), children: ["\uD83D\uDD14", _jsx("span", { className: "notification-badge", children: notifications.length })] }), showNotifications && (_jsxs("div", { className: "notification-panel", children: [_jsx("h3", { children: "Notifications" }), notifications.map(notif => (_jsxs("div", { className: "notification-item", children: [_jsx("p", { children: notif.message }), _jsx("small", { children: notif.time })] }, notif.id)))] }))] }), _jsx("button", { className: "btn btn-secondary-small", onClick: () => navigate('/settings'), children: "\u2699\uFE0F Settings" })] })] }));
};
export default Navbar;
