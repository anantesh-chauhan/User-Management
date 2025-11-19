/**
 * CreateUserPage Component
 * Page for creating a new user
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import UserForm from '../components/UserForm';
import { createUser } from '../services/api';
import './CreateUserPage.css';

const CreateUserPage = () => {
  const navigate = useNavigate();
  
  // State management
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Handle user creation
   */
  const handleCreateUser = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      // Create user via API
      const newUser = await createUser(userData);
      
      // Show success message
      alert(`User "${newUser.name}" created successfully!`);
      
      // Navigate back to home page
      navigate('/');
    } catch (err) {
      setError(err.message);
      alert(`Failed to create user: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle form cancellation
   */
  const handleCancel = () => {
    navigate('/');
  };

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
          <h1 style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            color: 'var(--text-primary)',
            margin: 0,
            fontWeight: '600'
          }}>
            Create New User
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
          title="Create New User"
          onSubmit={handleCreateUser}
          onCancel={handleCancel}
          isLoading={loading}
        />
      </div>
    </div>
  );
};

export default CreateUserPage;