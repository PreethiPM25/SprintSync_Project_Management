import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { useNotifications } from '../context/NotificationContext';
import '../styles/components.css';
const NotificationItem = ({ notification, onMarkAsRead, onDelete, }) => {
    const getIcon = (type) => {
        switch (type) {
            case 'task-assigned':
                return '📝';
            case 'deadline-approaching':
                return '⏰';
            case 'task-completed':
                return '✅';
            case 'comment-added':
                return '💬';
            case 'team-joined':
                return '👥';
            default:
                return '🔔';
        }
    };
    return (_jsxs("div", { className: `notification-item ${notification.read ? 'read' : 'unread'}`, children: [_jsx("div", { className: "notification-icon", children: getIcon(notification.type) }), _jsxs("div", { className: "notification-content", children: [_jsx("h4", { children: notification.title }), _jsx("p", { children: notification.message }), _jsx("small", { children: new Date(notification.createdAt).toLocaleString() })] }), _jsxs("div", { className: "notification-actions", children: [!notification.read && (_jsx("button", { className: "action-btn", onClick: () => onMarkAsRead(notification.id), title: "Mark as read", children: "\u2713" })), _jsx("button", { className: "action-btn delete", onClick: () => onDelete(notification.id), title: "Delete", children: "\u2715" })] })] }));
};
export const NotificationCenter = () => {
    const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification, clearAll } = useNotifications();
    const [isOpen, setIsOpen] = React.useState(false);
    return (_jsxs("div", { className: "notification-center", children: [_jsxs("button", { className: "notification-bell", onClick: () => setIsOpen(!isOpen), title: "Notifications", children: ["\uD83D\uDD14", unreadCount > 0 && _jsx("span", { className: "unread-badge", children: unreadCount })] }), isOpen && (_jsxs("div", { className: "notification-dropdown", children: [_jsxs("div", { className: "notification-header", children: [_jsx("h3", { children: "Notifications" }), _jsxs("div", { className: "header-actions", children: [unreadCount > 0 && (_jsx("button", { className: "btn-small", onClick: markAllAsRead, title: "Mark all as read", children: "Mark all as read" })), notifications.length > 0 && (_jsx("button", { className: "btn-small", onClick: clearAll, title: "Clear all", children: "Clear all" }))] })] }), _jsx("div", { className: "notifications-list", children: notifications.length === 0 ? (_jsx("div", { className: "empty-notifications", children: _jsx("p", { children: "No notifications" }) })) : (notifications.map(notification => (_jsx(NotificationItem, { notification: notification, onMarkAsRead: markAsRead, onDelete: deleteNotification }, notification.id)))) })] }))] }));
};
export default NotificationCenter;
