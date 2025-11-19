/**
 * UserList Component
 * A component for displaying a list of users in a responsive grid
 */

import React from 'react';
import UserCard from './UserCard';
import './UserList.css';

const UserList = ({ users, onDelete, onEdit, searchTerm = '' }) => {
  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredUsers.length === 0) {
    return (
      <div className="user-list-empty">
        <div className="user-list-empty-icon">👥</div>
        {searchTerm ? (
          <>
            <h3 className="user-list-empty-message">No users found</h3>
            <p className="user-list-empty-submessage">No users match your search criteria "{searchTerm}"</p>
          </>
        ) : (
          <>
            <h3 className="user-list-empty-message">No users available</h3>
            <p className="user-list-empty-submessage">Start by creating a new user</p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <div className="user-list-grid">
        {filteredUsers.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default UserList;