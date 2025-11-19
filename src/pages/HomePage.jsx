/**
 * HomePage Component
 * The main page displaying a list of users with search and create functionality
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import UserList from '../components/UserList';
import { fetchUsers, deleteUser } from '../services/api';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  
  // State management
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleting, setDeleting] = useState(null);

  /**
   * Load users from API on component mount
   */
  useEffect(() => {
    loadUsers();
  }, []);

  /**
   * Fetch users from the API
   */
  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await fetchUsers();
      setUsers(userData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle user deletion
   */
  const handleDeleteUser = async (userId) => {
    try {
      setDeleting(userId);
      await deleteUser(userId);
      
      // Remove user from local state (optimistic update)
      setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
      
      // Show success notification
      alert('User deleted successfully!');
    } catch (err) {
      alert(`Failed to delete user: ${err.message}`);
    } finally {
      setDeleting(null);
    }
  };

  /**
   * Handle user edit navigation
   */
  const handleEditUser = (user) => {
    navigate(`/edit/${user.id}`, { state: { user } });
  };

  /**
   * Handle search input change
   */
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  /**
   * Clear search
   */
  const clearSearch = () => {
    setSearchTerm('');
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '50vh',
        padding: 'clamp(2rem, 6vw, 4rem)',
        textAlign: 'center'
      }}>
        <div style={{
          width: 'clamp(2rem, 6vw, 3rem)',
          height: 'clamp(2rem, 6vw, 3rem)',
          border: '3px solid var(--border-color)',
          borderTop: '3px solid var(--primary-color)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: 'clamp(1rem, 3vw, 1.5rem)'
        }}></div>
        <p style={{
          fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
          color: 'var(--text-secondary)',
          margin: 0
        }}>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '50vh',
        padding: 'clamp(2rem, 6vw, 4rem)',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'var(--card-background)',
          border: '1px solid var(--error-color)',
          borderRadius: 'var(--border-radius-lg)',
          padding: 'clamp(1.5rem, 4vw, 2rem)',
          boxShadow: 'var(--shadow-md)',
          maxWidth: '500px',
          width: '100%'
        }}>
          <h2 style={{
            fontSize: 'clamp(1.25rem, 3.5vw, 1.5rem)',
            color: 'var(--error-color)',
            marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
            fontWeight: '600'
          }}>Error Loading Users</h2>
          <p style={{
            fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
            color: 'var(--text-secondary)',
            marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
            lineHeight: '1.5'
          }}>{error}</p>
          <button
            onClick={loadUsers}
            style={{
              padding: 'clamp(0.75rem, 2vw, 0.875rem) clamp(1.5rem, 4vw, 2rem)',
              background: 'var(--primary-color)',
              color: 'var(--text-light)',
              border: 'none',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: 'clamp(0.875rem, 2.2vw, 0.9375rem)',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--primary-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'var(--primary-color)'}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <header className="home-page-header">
        <nav className="home-page-nav">
          <div className="home-page-logo">
            👥 User Management
          </div>
          <div className="home-page-nav-actions">
            <Link to="/create" className="home-page-add-button">
              + Create User
            </Link>

            
          </div>
        </nav>
      </header>

      <main className="home-page-main">
        <div className="home-page-container">
          <div className="home-page-hero">
            <h1 className="home-page-title">User Management</h1>
            <p className="home-page-subtitle">Manage your users with ease and efficiency</p>
          </div>

          <div className="home-page-content">
            <div className="home-page-stats">
              <div className="home-page-stat-card">
                <div className="home-page-stat-icon">👤</div>
                <div className="home-page-stat-number">{users.length}</div>
                <div className="home-page-stat-label">Total Users</div>
              </div>
              <div className="home-page-stat-card">
                <div className="home-page-stat-icon">🔍</div>
                <div className="home-page-stat-number">
                  {users.filter(user =>
                    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    user.username.toLowerCase().includes(searchTerm.toLowerCase())
                  ).length}
                </div>
                <div className="home-page-stat-label">Filtered Users</div>
              </div>
            </div>

            <div className="search-container" style={{ marginBottom: 'clamp(1.5rem, 4vw, 2rem)' }}>
              <input
                type="text"
                placeholder="Search users by name, email, or username..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="search-input"
                style={{ 
                  width: '100%',
                  maxWidth: '400px',
                  margin: '0 auto',
                  display: 'block',
                  padding: 'clamp(0.75rem, 2vw, 0.875rem)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-sm)',
                  background: 'var(--input-background)',
                  color: 'var(--text-primary)',
                  fontSize: 'clamp(0.875rem, 2.2vw, 0.9375rem)'
                }}
                aria-label="Search users"
              />
            </div>

            {deleting && (
              <div style={{ 
                textAlign: 'center', 
                marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'clamp(0.5rem, 1.5vw, 0.75rem)'
              }}>
                <div style={{
                  width: 'clamp(1.5rem, 4vw, 2rem)',
                  height: 'clamp(1.5rem, 4vw, 2rem)',
                  border: '2px solid var(--border-color)',
                  borderTop: '2px solid var(--primary-color)',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                <p style={{
                  fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                  color: 'var(--text-secondary)',
                  margin: 0
                }}>Deleting user...</p>
              </div>
            )}

            <UserList
              users={users}
              onDelete={handleDeleteUser}
              onEdit={handleEditUser}
              searchTerm={searchTerm}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;