import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onRetry, className = '' }) => {
  return (
    <div className={`error-message ${className}`}>
      <div className="error-message-icon">⚠️</div>
      <div className="error-message-content">
        <h3 className="error-message-title">Oops! Something went wrong</h3>
        <p className="error-message-text">{message}</p>
        {onRetry && (
          <div className="error-message-actions">
            <button className="error-message-button primary" onClick={onRetry}>
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;