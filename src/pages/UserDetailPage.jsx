/**
 * UserDetailPage Component
 * Displays detailed information about a specific user
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchUserById, deleteUser } from '../services/api';
import './UserDetailPage.css';

const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // State management
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  /**
   * Load user data on component mount
   */
  useEffect(() => {
    loadUser();
  }, [id]);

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
   * Handle user deletion
   */
  const handleDeleteUser = async () => {
    if (!window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      return;
    }

    try {
      setDeleting(true);
      await deleteUser(user.id);
      alert('User deleted successfully!');
      navigate('/');
    } catch (err) {
      alert(`Failed to delete user: ${err.message}`);
    } finally {
      setDeleting(false);
    }
  };

  /**
   * Handle edit navigation
   */
  const handleEditUser = () => {
    navigate(`/edit/${user.id}`, { state: { user } });
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: 'clamp(2rem, 6vw, 4rem)',
        textAlign: 'center',
        background: 'var(--background-primary)'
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
        }}>Loading user details...</p>
      </div>
    );
  }

  if (error) {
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
          }}>The user you're looking for doesn't exist.</p>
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
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        {/* Header with navigation and actions */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'clamp(1.5rem, 4vw, 2.5rem)',
          background: 'var(--card-background)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          padding: 'clamp(1.5rem, 4vw, 2rem)',
          boxShadow: 'var(--shadow-md)',
          flexWrap: 'wrap',
          gap: 'clamp(1rem, 3vw, 1.5rem)'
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
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--primary-hover)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--primary-color)'}
          >
            ← Back to Users
          </Link>
          <div style={{
            display: 'flex',
            gap: 'clamp(0.75rem, 2vw, 1rem)',
            flexWrap: 'wrap'
          }}>
            <button 
              onClick={handleEditUser}
              disabled={deleting}
              style={{
                padding: 'clamp(0.625rem, 1.5vw, 0.75rem) clamp(1rem, 3vw, 1.5rem)',
                background: 'var(--secondary-color)',
                color: 'var(--text-light)',
                border: 'none',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                fontWeight: '500',
                cursor: deleting ? 'not-allowed' : 'pointer',
                transition: 'var(--transition-fast)',
                opacity: deleting ? 0.6 : 1
              }}
              onMouseEnter={(e) => !deleting && (e.target.style.background = 'var(--secondary-hover)')}
              onMouseLeave={(e) => !deleting && (e.target.style.background = 'var(--secondary-color)')}
            >
              Edit User
            </button>
            <button 
              onClick={handleDeleteUser}
              disabled={deleting}
              style={{
                padding: 'clamp(0.625rem, 1.5vw, 0.75rem) clamp(1rem, 3vw, 1.5rem)',
                background: deleting ? 'var(--text-secondary)' : 'var(--danger-color)',
                color: 'var(--text-light)',
                border: 'none',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                fontWeight: '500',
                cursor: deleting ? 'not-allowed' : 'pointer',
                transition: 'var(--transition-fast)',
                opacity: deleting ? 0.6 : 1
              }}
              onMouseEnter={(e) => !deleting && (e.target.style.background = 'var(--danger-hover)')}
              onMouseLeave={(e) => !deleting && (e.target.style.background = 'var(--danger-color)')}
            >
              {deleting ? 'Deleting...' : 'Delete User'}
            </button>
          </div>
        </div>

        {/* User detail card */}
        <div style={{
          background: 'var(--card-background)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--border-radius-lg)',
          padding: 'clamp(2rem, 5vw, 3rem)',
          boxShadow: 'var(--shadow-md)'
        }}>
          {/* User header with avatar and basic info */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(1.5rem, 4vw, 2.5rem)',
            marginBottom: 'clamp(2rem, 5vw, 3rem)',
            paddingBottom: 'clamp(1.5rem, 4vw, 2rem)',
            borderBottom: '1px solid var(--border-color)',
            flexWrap: 'wrap'
          }}>
            <div style={{
              width: 'clamp(4rem, 10vw, 6rem)',
              height: 'clamp(4rem, 10vw, 6rem)',
              background: 'var(--primary-color)',
              color: 'var(--text-light)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: '600',
              flexShrink: 0
            }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <h1 style={{
                fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
                color: 'var(--text-primary)',
                margin: '0 0 clamp(0.5rem, 1.5vw, 0.75rem) 0',
                fontWeight: '600',
                lineHeight: '1.2'
              }}>
                {user.name}
              </h1>
              <p style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                color: 'var(--text-secondary)',
                margin: 0,
                fontWeight: '500'
              }}>
                @{user.username}
              </p>
            </div>
          </div>

          {/* Info sections */}
          <div style={{
            display: 'grid',
            gap: 'clamp(2rem, 5vw, 3rem)'
          }}>
            {/* Contact Information */}
            <div>
              <h2 style={{
                fontSize: 'clamp(1.25rem, 3.5vw, 1.5rem)',
                color: 'var(--text-primary)',
                marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
                fontWeight: '600'
              }}>
                Contact Information
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'clamp(1rem, 3vw, 1.5rem)'
              }}>
                <div style={{
                  background: 'var(--background-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-sm)',
                  padding: 'clamp(1rem, 3vw, 1.5rem)'
                }}>
                  <label style={{
                    display: 'block',
                    fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                    color: 'var(--text-secondary)',
                    fontWeight: '500',
                    marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Email
                  </label>
                  <a href={`mailto:${user.email}`} style={{
                    fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                    color: 'var(--primary-color)',
                    textDecoration: 'none',
                    fontWeight: '500',
                    transition: 'var(--transition-fast)'
                  }}>
                    {user.email}
                  </a>
                </div>
                <div style={{
                  background: 'var(--background-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-sm)',
                  padding: 'clamp(1rem, 3vw, 1.5rem)'
                }}>
                  <label style={{
                    display: 'block',
                    fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                    color: 'var(--text-secondary)',
                    fontWeight: '500',
                    marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Phone
                  </label>
                  <a href={`tel:${user.phone}`} style={{
                    fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                    color: 'var(--primary-color)',
                    textDecoration: 'none',
                    fontWeight: '500',
                    transition: 'var(--transition-fast)'
                  }}>
                    {user.phone}
                  </a>
                </div>
                {user.website && (
                  <div style={{
                    background: 'var(--background-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-sm)',
                    padding: 'clamp(1rem, 3vw, 1.5rem)'
                  }}>
                    <label style={{
                      display: 'block',
                      fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                      color: 'var(--text-secondary)',
                      fontWeight: '500',
                      marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Website
                    </label>
                    <a 
                      href={`https://${user.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{
                        fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                        color: 'var(--primary-color)',
                        textDecoration: 'none',
                        fontWeight: '500',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      {user.website}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Company Information */}
            {user.company && (
              <div>
                <h2 style={{
                  fontSize: 'clamp(1.25rem, 3.5vw, 1.5rem)',
                  color: 'var(--text-primary)',
                  marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
                  fontWeight: '600'
                }}>
                  Company
                </h2>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: 'clamp(1rem, 3vw, 1.5rem)'
                }}>
                  <div style={{
                    background: 'var(--background-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-sm)',
                    padding: 'clamp(1rem, 3vw, 1.5rem)'
                  }}>
                    <label style={{
                      display: 'block',
                      fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                      color: 'var(--text-secondary)',
                      fontWeight: '500',
                      marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Company Name
                    </label>
                    <span style={{
                      fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                      color: 'var(--text-primary)',
                      fontWeight: '500'
                    }}>
                      {user.company.name}
                    </span>
                  </div>
                  {user.company.catchPhrase && (
                    <div style={{
                      background: 'var(--background-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--border-radius-sm)',
                      padding: 'clamp(1rem, 3vw, 1.5rem)'
                    }}>
                      <label style={{
                        display: 'block',
                        fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                        color: 'var(--text-secondary)',
                        fontWeight: '500',
                        marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Catch Phrase
                      </label>
                      <span style={{
                        fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                        color: 'var(--text-primary)',
                        fontWeight: '500',
                        fontStyle: 'italic'
                      }}>
                        "{user.company.catchPhrase}"
                      </span>
                    </div>
                  )}
                  {user.company.bs && (
                    <div style={{
                      background: 'var(--background-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--border-radius-sm)',
                      padding: 'clamp(1rem, 3vw, 1.5rem)'
                    }}>
                      <label style={{
                        display: 'block',
                        fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                        color: 'var(--text-secondary)',
                        fontWeight: '500',
                        marginBottom: 'clamp(0.5rem, 1.5vw, 0.75rem)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Business
                      </label>
                      <span style={{
                        fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                        color: 'var(--text-primary)',
                        fontWeight: '500'
                      }}>
                        {user.company.bs}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Address Information */}
            {user.address && (
              <div>
                <h2 style={{
                  fontSize: 'clamp(1.25rem, 3.5vw, 1.5rem)',
                  color: 'var(--text-primary)',
                  marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
                  fontWeight: '600'
                }}>
                  Address
                </h2>
                <div style={{
                  background: 'var(--background-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-sm)',
                  padding: 'clamp(1.5rem, 4vw, 2rem)'
                }}>
                  <p style={{
                    fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                    color: 'var(--text-primary)',
                    margin: '0 0 clamp(0.5rem, 1.5vw, 0.75rem) 0',
                    fontWeight: '500',
                    lineHeight: '1.5'
                  }}>
                    {user.address.street}
                    {user.address.suite && `, ${user.address.suite}`}
                  </p>
                  <p style={{
                    fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                    color: 'var(--text-primary)',
                    margin: '0 0 clamp(0.75rem, 2vw, 1rem) 0',
                    fontWeight: '500',
                    lineHeight: '1.5'
                  }}>
                    {user.address.city}, {user.address.zipcode}
                  </p>
                  {user.address.geo && (
                    <p style={{
                      fontSize: 'clamp(0.8125rem, 2vw, 0.875rem)',
                      color: 'var(--text-secondary)',
                      margin: 0,
                      fontFamily: 'monospace'
                    }}>
                      Coordinates: {user.address.geo.lat}, {user.address.geo.lng}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailPage;