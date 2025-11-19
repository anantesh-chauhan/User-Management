/**
 * App Component
 * Main application component with routing configuration and theme support
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import UserDetailPage from './pages/UserDetailPage';
import CreateUserPage from './pages/CreateUserPage';
import EditUserPage from './pages/EditUserPage';
import './App.css';

function App() {
  // Theme management state
  const [theme, setTheme] = useState(() => {
    // Check for saved theme preference or default to 'light'
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    
    return 'light';
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Theme toggle function
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <Router>
      <div className="app">
        {/* Theme Toggle Button */}
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          style={{
            position: 'fixed',
            top: 'clamp(1rem, 3vw, 1.5rem)',
            right: 'clamp(1rem, 3vw, 1.5rem)',
            zIndex: 1000,
            background: 'var(--card-background)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-sm)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            padding: 'clamp(0.5rem, 1.5vw, 0.625rem)',
            fontSize: 'clamp(1rem, 2.5vw, 1.125rem)',
            transition: 'var(--transition-fast)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 'clamp(2rem, 5vw, 2.5rem)',
            minHeight: 'clamp(2rem, 5vw, 2.5rem)',
            boxShadow: 'var(--shadow-sm)'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--background-tertiary)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--card-background)'}
        >
          {theme === 'light' ? (
            <svg fill="currentColor" viewBox="0 0 20 20" style={{ width: '1em', height: '1em' }}>
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg fill="currentColor" viewBox="0 0 20 20" style={{ width: '1em', height: '1em' }}>
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>

        {/* Main Content Area */}
        <main style={{
          minHeight: '100vh',
          background: 'var(--background-primary)',
          color: 'var(--text-primary)',
          transition: 'background-color 0.3s ease, color 0.3s ease'
        }}>
          <Routes>
            {/* Home page - displays list of users */}
            <Route path="/" element={<HomePage />} />
            
            {/* User detail page - displays detailed info for a specific user */}
            <Route path="/user/:id" element={<UserDetailPage />} />
            
            {/* Create user page - form to create a new user */}
            <Route path="/create" element={<CreateUserPage />} />
            
            {/* Edit user page - form to edit an existing user */}
            <Route path="/edit/:id" element={<EditUserPage />} />
            
            {/* Catch-all route for 404 */}
            <Route path="*" element={
              <div style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: 'clamp(2rem, 6vw, 4rem)',
                background: 'var(--background-primary)'
              }}>
                <div style={{
                  background: 'var(--card-background)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-lg)',
                  padding: 'clamp(2rem, 6vw, 3rem)',
                  boxShadow: 'var(--shadow-md)',
                  maxWidth: '500px',
                  width: '100%'
                }}>
                  <h2 style={{
                    fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                    color: 'var(--text-primary)',
                    marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
                    fontWeight: '600'
                  }}>
                    404 - Page Not Found
                  </h2>
                  <p style={{
                    fontSize: 'clamp(0.875rem, 2.2vw, 1rem)',
                    color: 'var(--text-secondary)',
                    marginBottom: 'clamp(1.5rem, 4vw, 2rem)',
                    lineHeight: '1.5'
                  }}>
                    The page you're looking for doesn't exist or has been moved.
                  </p>
                  <a 
                    href="/" 
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 'clamp(0.75rem, 2vw, 0.875rem) clamp(1.5rem, 4vw, 2rem)',
                      background: 'var(--primary-color)',
                      color: 'var(--text-light)',
                      textDecoration: 'none',
                      borderRadius: 'var(--border-radius-sm)',
                      fontSize: 'clamp(0.875rem, 2.2vw, 0.9375rem)',
                      fontWeight: '500',
                      transition: 'var(--transition-fast)',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'var(--primary-hover)';
                      e.target.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'var(--primary-color)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    Return to Home
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
