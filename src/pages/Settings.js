import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/pages.css';
const Settings = () => {
    const navigate = useNavigate();
    const { user, logout, updateProfile, changePassword } = useAuth();
    const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });
    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            await updateProfile(formData.name, formData.email);
            setMessage('Profile updated successfully!');
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Update failed');
        }
    };
    const handleChangePassword = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        try {
            await changePassword(passwordData.oldPassword, passwordData.newPassword);
            setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
            setMessage('Password changed successfully!');
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Password change failed');
        }
    };
    const handleToggleDarkMode = () => {
        setDarkMode(!darkMode);
        localStorage.setItem('darkMode', (!darkMode).toString());
        document.documentElement.classList.toggle('dark-mode');
    };
    const handleLogout = () => {
        logout();
        navigate('/login');
    };
    return (_jsxs("div", { className: "dashboard-container", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "main-content", children: [_jsx(Navbar, {}), _jsxs("div", { className: "settings-content", children: [_jsx("h1", { children: "Settings" }), message && _jsx("div", { className: "success-message", children: message }), error && _jsx("div", { className: "error-message", children: error }), _jsxs("section", { className: "settings-section", children: [_jsx("h2", { children: "Profile Settings" }), _jsxs("form", { onSubmit: handleUpdateProfile, className: "settings-form", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Full Name" }), _jsx("input", { type: "text", value: formData.name, onChange: (e) => setFormData({ ...formData, name: e.target.value }), placeholder: "Your name" })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Email" }), _jsx("input", { type: "email", value: formData.email, onChange: (e) => setFormData({ ...formData, email: e.target.value }), placeholder: "your@email.com" })] }), _jsx("button", { type: "submit", className: "btn btn-primary", children: "Update Profile" })] })] }), _jsxs("section", { className: "settings-section", children: [_jsx("h2", { children: "Change Password" }), _jsxs("form", { onSubmit: handleChangePassword, className: "settings-form", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Current Password" }), _jsx("input", { type: "password", value: passwordData.oldPassword, onChange: (e) => setPasswordData({ ...passwordData, oldPassword: e.target.value }), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", required: true })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "New Password" }), _jsx("input", { type: "password", value: passwordData.newPassword, onChange: (e) => setPasswordData({ ...passwordData, newPassword: e.target.value }), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", required: true }), _jsx("small", { children: "At least 8 characters" })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { children: "Confirm New Password" }), _jsx("input", { type: "password", value: passwordData.confirmPassword, onChange: (e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value }), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", required: true })] }), _jsx("button", { type: "submit", className: "btn btn-primary", children: "Change Password" })] })] }), _jsxs("section", { className: "settings-section", children: [_jsx("h2", { children: "Appearance" }), _jsxs("div", { className: "settings-toggle", children: [_jsx("label", { children: "Dark Mode" }), _jsx("button", { className: `toggle-btn ${darkMode ? 'active' : ''}`, onClick: handleToggleDarkMode, children: darkMode ? 'ON' : 'OFF' })] })] }), _jsxs("section", { className: "settings-section danger-zone", children: [_jsx("h2", { children: "Danger Zone" }), _jsx("div", { className: "danger-actions", children: _jsx("button", { className: "btn btn-danger", onClick: handleLogout, children: "Logout" }) })] })] })] })] }));
};
export default Settings;
