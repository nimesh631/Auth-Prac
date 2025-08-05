import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Welcome, {user?.email}</h1>
      <p>Your role: {user?.role}</p>

      {/* 🔐 Show admin link only if user is admin */}
      {user?.role === 'admin' && (
        <div>
          <Link to="/admin">Admin Panel</Link>
        </div>
      )}

      {/* 🚪 Logout button */}
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;
