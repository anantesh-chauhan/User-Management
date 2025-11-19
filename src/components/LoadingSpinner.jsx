import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', message = 'Loading...', className = '' }) => {
  return (
    <div className={`loading-spinner ${size} ${className}`}>
      <div className="loading-spinner-icon"></div>
      {message && <span className="loading-spinner-text">{message}</span>}
    </div>
  );
};

export default LoadingSpinner;