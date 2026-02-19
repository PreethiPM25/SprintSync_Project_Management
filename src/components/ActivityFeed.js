import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import '../styles/components.css';
export const ActivityFeed = ({ activities, maxItems = 10 }) => {
    const [expandAll, setExpandAll] = useState(false);
    const displayedActivities = expandAll ? activities : activities.slice(0, maxItems);
    const getActivityIcon = (type) => {
        switch (type) {
            case 'task-created':
                return '➕';
            case 'task-updated':
                return '✏️';
            case 'task-completed':
                return '✅';
            case 'comment-added':
                return '💬';
            case 'member-joined':
                return '👋';
            default:
                return '📌';
        }
    };
    const getActivityColor = (type) => {
        switch (type) {
            case 'task-created':
                return '#2563eb';
            case 'task-completed':
                return '#16a34a';
            case 'comment-added':
                return '#f59e0b';
            case 'member-joined':
                return '#8b5cf6';
            default:
                return '#6b7280';
        }
    };
    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);
        if (diffMins < 1)
            return 'just now';
        if (diffMins < 60)
            return `${diffMins}m ago`;
        if (diffHours < 24)
            return `${diffHours}h ago`;
        if (diffDays < 7)
            return `${diffDays}d ago`;
        return date.toLocaleDateString();
    };
    return (_jsxs("div", { className: "activity-feed", children: [_jsx("h3", { children: "Activity Feed" }), activities.length === 0 ? (_jsx("p", { className: "empty-activity", children: "No activities yet" })) : (_jsxs(_Fragment, { children: [_jsx("ul", { className: "activity-list", children: displayedActivities.map(activity => (_jsxs("li", { className: "activity-item", children: [_jsx("span", { className: "activity-icon", style: { color: getActivityColor(activity.type) }, children: getActivityIcon(activity.type) }), _jsxs("div", { className: "activity-content", children: [_jsxs("p", { className: "activity-description", children: [_jsx("strong", { children: activity.user }), " ", activity.description] }), _jsx("time", { className: "activity-time", children: formatTime(activity.timestamp) })] })] }, activity.id))) }), activities.length > maxItems && !expandAll && (_jsxs("button", { className: "btn-expand", onClick: () => setExpandAll(true), children: ["View ", activities.length - maxItems, " more activities"] })), expandAll && activities.length > maxItems && (_jsx("button", { className: "btn-expand", onClick: () => setExpandAll(false), children: "Show less" }))] }))] }));
};
export default ActivityFeed;
