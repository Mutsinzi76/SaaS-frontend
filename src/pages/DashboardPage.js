import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import { logout, getUserData } from '../utils/auth';
import '../styles/dashboard.css';

function DashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await userAPI.getProfile();
      setUser(response.data);
    } catch (error) {
      console.error('Failed to fetch user data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>SaaS Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </nav>
      <main className="dashboard-content">
        <h2>Welcome, {user?.email}!</h2>
        <div className="dashboard-card">
          <h3>Your Profile</h3>
          <p>Email: {user?.email}</p>
          <p>User ID: {user?.id}</p>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
