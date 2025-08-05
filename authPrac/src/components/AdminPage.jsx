import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminPage() {
  const { user } = useAuth();

  return (
    <div>
      {user?.role === 'admin' ? (
        <div>
          <h1>Admin Panel</h1>
          {/* Admin-only content here */}
          <p>Welcome, Admin!</p>
          <Link to="/dashboard">Go to Dashboard</Link>
        </div>
      ) : (
        <p>Access Denied. You do not have permission to view this page.</p>
      )}
    </div>
  );
}

export default AdminPage;
