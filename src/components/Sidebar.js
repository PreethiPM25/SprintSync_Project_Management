import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/components.css';
const Sidebar = () => {
    const { user } = useAuth();
    return (_jsxs("aside", { className: "sidebar", children: [_jsx("div", { className: "sidebar-header", children: _jsx("h1", { children: "\uD83D\uDE80 SprintSync" }) }), _jsxs("nav", { className: "sidebar-nav", children: [_jsxs(Link, { to: "/dashboard", className: "nav-link", children: [_jsx("span", { children: "\uD83D\uDCCA" }), " Dashboard"] }), _jsxs(Link, { to: "/settings", className: "nav-link", children: [_jsx("span", { children: "\u2699\uFE0F" }), " Settings"] })] }), _jsx("div", { className: "sidebar-footer", children: _jsxs("div", { className: "user-info", children: [_jsx("p", { children: user?.name }), _jsx("small", { children: user?.email })] }) })] }));
};
export default Sidebar;
