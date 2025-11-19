/**
 * EditUserPage Component
 * Page for editing an existing user
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import UserForm from '../components/UserForm';
import { fetchUserById, updateUser } from '../services/api';
import './EditUserPage.css';

const EditUserPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  // State management
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Load user data on component mount
   */
  useEffect(() => {
    // If user data is passed via navigation state, use it
    if (location.state?.user) {
      setUser(location.state.user);
      setLoading(false);
    } else {
      // Otherwise, fetch from API
      loadUser();
    }
  }, [id, location.state]);

  /**
   * Fetch user data from API
   */
  const loadUser = async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await fetchUserById(id);
      setUser(userData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle user update
   */
  const handleUpdateUser = async (userData) => {
    try {
      setSaving(true);
      setError(null);
      
      // Update user via API
      const updatedUser = await updateUser(id, userData);
      
      // Show success message
      alert(`User "${updatedUser.name}" updated successfully!`);
      
      // Navigate back to user detail page or home
      navigate(`/user/${id}`);
    } catch (err) {
      setError(err.message);
      alert(`Failed to update user: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  /**
   * Handle form cancellation
   */
  const handleCancel = () => {
    // Navigate back to user detail page or home
    navigate(`/user/${id}`);
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--background-primary)',
        padding: 'clamp(1rem, 3vw, 2rem)'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'var(--card-background)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          boxShadow: 'var(--shadow-md)'
        }}>
          <Link 
            to="/" 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'clamp(0.5rem, 1.5vw, 0.75rem)',
              color: 'var(--primary-color)',
              textDecoration: 'none',
              fontSize: 'clamp(0.875rem, 2.2vw, 0.9375rem)',
              fontWeight: '500',
              marginBottom: 'clamp(2rem, 5vw, 3rem)',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--primary-hover)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--primary-color)'}
          >
            ← Back to Users
          </Link>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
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
            }}>Loading user data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--background-primary)',
        padding: 'clamp(1rem, 3vw, 2rem)'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'var(--card-background)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          boxShadow: 'var(--shadow-md)'
        }}>
          <Link 
            to="/" 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'clamp(0.5rem, 1.5vw, 0.75rem)',
              color: 'var(--primary-color)',
              textDecoration: 'none',
              fontSize: 'clamp(0.875rem, 2.2vw, 0.9375rem)',
              fontWeight: '500',
              marginBottom: 'clamp(2rem, 5vw, 3rem)',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--primary-hover)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--primary-color)'}
          >
            ← Back to Users
          </Link>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(2rem, 6vw, 4rem)',
            textAlign: 'center'
          }}>
            <div style={{
              background: 'var(--card-background)',
              border: '1px solid var(--error-color)',
              borderRadius: 'var(--border-radius-lg)',
              padding: 'clamp(1.5rem, 4vw, 2rem)',
              boxShadow: 'var(--shadow-md)',
              width: '100%'
            }}>
              <h2 style={{
                fontSize: 'clamp(1.25rem, 3.5vw, 1.5rem)',
                color: 'var(--error-color)',
                marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
                fontWeight: '600'
              }}>Error Loading User</h2>
              <p style={{
                fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                color: 'var(--text-secondary)',
                marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
                lineHeight: '1.5'
              }}>{error}</p>
              <button
                onClick={loadUser}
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
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--background-primary)',
        padding: 'clamp(1rem, 3vw, 2rem)'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'var(--card-background)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          boxShadow: 'var(--shadow-md)',
          textAlign: 'center'
        }}>
          <Link 
            to="/" 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'clamp(0.5rem, 1.5vw, 0.75rem)',
              color: 'var(--primary-color)',
              textDecoration: 'none',
              fontSize: 'clamp(0.875rem, 2.2vw, 0.9375rem)',
              fontWeight: '500',
              marginBottom: 'clamp(2rem, 5vw, 3rem)',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--primary-hover)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--primary-color)'}
          >
            ← Back to Users
          </Link>
          <h2 style={{
            fontSize: 'clamp(1.25rem, 3.5vw, 1.5rem)',
            color: 'var(--text-primary)',
            marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
            fontWeight: '600'
          }}>User not found</h2>
          <p style={{
            fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
            color: 'var(--text-secondary)',
            margin: 0,
            lineHeight: '1.5'
          }}>The user you're trying to edit doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--background-primary)',
      padding: 'clamp(1rem, 3vw, 2rem)'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'var(--card-background)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-lg)',
        padding: 'clamp(1.5rem, 4vw, 2.5rem)',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'clamp(1.5rem, 4vw, 2.5rem)',
          paddingBottom: 'clamp(1rem, 3vw, 1.5rem)',
          borderBottom: '1px solid var(--border-color)',
          flexWrap: 'wrap',
          gap: 'clamp(1rem, 3vw, 1.5rem)'
        }}>
          <Link 
            to={`/user/${id}`} 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'clamp(0.5rem, 1.5vw, 0.75rem)',
              color: 'var(--primary-color)',
              textDecoration: 'none',
              fontSize: 'clamp(0.875rem, 2.2vw, 0.9375rem)',
              fontWeight: '500',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--primary-hover)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--primary-color)'}
          >
            ← Back to User Details
          </Link>
          <h1 style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            color: 'var(--text-primary)',
            margin: 0,
            fontWeight: '600'
          }}>
            Edit User - {user.name}
          </h1>
        </div>

        {error && (
          <div style={{
            background: 'var(--error-bg)',
            border: '1px solid var(--error-color)',
            borderRadius: 'var(--border-radius-sm)',
            padding: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: 'clamp(1.5rem, 4vw, 2rem)'
          }}>
            <p style={{
              fontSize: 'clamp(0.875rem, 2.2vw, 0.9375rem)',
              color: 'var(--error-color)',
              margin: 0,
              fontWeight: '500'
            }}>
              {error}
            </p>
          </div>
        )}

        <UserForm
          user={user}
          title={`Edit User - ${user.name}`}
          onSubmit={handleUpdateUser}
          onCancel={handleCancel}
          isLoading={saving}
        />
      </div>
    </div>
  );
};

export default EditUserPage;