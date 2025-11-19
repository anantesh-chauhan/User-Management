/**
 * UserCard Component
 * A reusable card component for displaying user information
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UserCard.css';

const UserCard = ({ user, onDelete, onEdit }) => {
  const navigate = useNavigate();

  /**
   * Handle viewing user details
   */
  const handleViewDetails = () => {
    navigate(`/user/${user.id}`);
  };

  /**
   * Handle user deletion with confirmation
   */
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      onDelete(user.id);
    }
  };

  return (
    <div className="user-card">
      <div className="user-card-header">
        <div className="user-card-avatar">
          {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
        </div>
        <div className="user-card-info">
          <h3 className="user-card-name">{user.name}</h3>
          <p className="user-card-username">@{user.username}</p>
        </div>
      </div>
      
      <div className="user-card-content">
        <div className="user-card-detail">
          <span className="user-card-detail-icon">📧</span>
          <span className="user-card-detail-text">{user.email}</span>
        </div>
        <div className="user-card-detail">
          <span className="user-card-detail-icon">📞</span>
          <span className="user-card-detail-text">{user.phone}</span>
        </div>
        {user.website && (
          <div className="user-card-detail">
            <span className="user-card-detail-icon">🌐</span>
            <span className="user-card-detail-text">{user.website}</span>
          </div>
        )}
        {user.company && (
          <div className="user-card-detail">
            <span className="user-card-detail-icon">🏢</span>
            <span className="user-card-detail-text">{user.company.name}</span>
          </div>
        )}
      </div>
      
      <div className="user-card-actions">
        <button 
          onClick={handleViewDetails}
          className="user-card-button primary"
          aria-label={`View details for ${user.name}`}
        >
          View
        </button>
        <button 
          onClick={() => navigate(`/edit/${user.id}`)}
          className="user-card-button secondary"
          aria-label={`Edit ${user.name}`}
        >
          Edit
        </button>
        <button 
          onClick={handleDelete}
          className="user-card-button danger"
          aria-label={`Delete ${user.name}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;