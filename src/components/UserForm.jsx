/**
 * UserForm Component
 * A reusable form component for creating and editing users
 */

import React, { useState, useEffect } from 'react';
import './UserForm.css';

const UserForm = ({ 
  user = null, 
  onSubmit, 
  onCancel, 
  isLoading = false,
  title = 'User Form' 
}) => {
  // Form state management
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    website: '',
    company: { name: '' },
    address: {
      street: '',
      suite: '',
      city: '',
      zipcode: ''
    }
  });

  const [errors, setErrors] = useState({});

  // Populate form with user data when editing
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        username: user.username || '',
        email: user.email || '',
        phone: user.phone || '',
        website: user.website || '',
        company: { name: user.company?.name || '' },
        address: {
          street: user.address?.street || '',
          suite: user.address?.suite || '',
          city: user.address?.city || '',
          zipcode: user.address?.zipcode || ''
        }
      });
    }
  }, [user]);

  /**
   * Handle input changes
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('company.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        company: { ...prev.company, [field]: value }
      }));
    } else if (name.startsWith('address.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        address: { ...prev.address, [field]: value }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear specific field error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Validate form data
   */
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email format is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className={`user-form ${isLoading ? 'user-form-loading' : ''}`}>
      <h2 className="user-form-title">{title}</h2>
      
      <form onSubmit={handleSubmit} className="user-form-grid">
        <div className="user-form-section">
          <h3 className="user-form-section-title">Personal Information</h3>
          
          <div className="user-form-row">
            <div className="user-form-group">
              <label htmlFor="name" className="user-form-label required">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`user-form-input ${errors.name ? 'error' : ''}`}
                placeholder="Enter full name"
                disabled={isLoading}
              />
              {errors.name && <div className="user-form-error">⚠️ {errors.name}</div>}
            </div>

            <div className="user-form-group">
              <label htmlFor="username" className="user-form-label required">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`user-form-input ${errors.username ? 'error' : ''}`}
                placeholder="Enter username"
                disabled={isLoading}
              />
              {errors.username && <div className="user-form-error">⚠️ {errors.username}</div>}
            </div>
          </div>

          <div className="user-form-row">
            <div className="user-form-group">
              <label htmlFor="email" className="user-form-label required">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`user-form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter email address"
                disabled={isLoading}
              />
              {errors.email && <div className="user-form-error">⚠️ {errors.email}</div>}
            </div>

            <div className="user-form-group">
              <label htmlFor="phone" className="user-form-label required">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`user-form-input ${errors.phone ? 'error' : ''}`}
                placeholder="Enter phone number"
                disabled={isLoading}
              />
              {errors.phone && <div className="user-form-error">⚠️ {errors.phone}</div>}
            </div>
          </div>

          <div className="user-form-group">
            <label htmlFor="website" className="user-form-label">
              Website
            </label>
            <input
              type="text"
              id="website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="user-form-input"
              placeholder="Enter website URL"
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="user-form-section">
          <h3 className="user-form-section-title">Company Information</h3>
          
          <div className="user-form-group">
            <label htmlFor="company.name" className="user-form-label">
              Company Name
            </label>
            <input
              type="text"
              id="company.name"
              name="company.name"
              value={formData.company.name}
              onChange={handleChange}
              className="user-form-input"
              placeholder="Enter company name"
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="user-form-section">
          <h3 className="user-form-section-title">Address Information</h3>
          
          <div className="user-form-row">
            <div className="user-form-group">
              <label htmlFor="address.street" className="user-form-label">
                Street
              </label>
              <input
                type="text"
                id="address.street"
                name="address.street"
                value={formData.address.street}
                onChange={handleChange}
                className="user-form-input"
                placeholder="Enter street address"
                disabled={isLoading}
              />
            </div>

            <div className="user-form-group">
              <label htmlFor="address.suite" className="user-form-label">
                Suite/Apt
              </label>
              <input
                type="text"
                id="address.suite"
                name="address.suite"
                value={formData.address.suite}
                onChange={handleChange}
                className="user-form-input"
                placeholder="Enter suite/apartment"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="user-form-row">
            <div className="user-form-group">
              <label htmlFor="address.city" className="user-form-label">
                City
              </label>
              <input
                type="text"
                id="address.city"
                name="address.city"
                value={formData.address.city}
                onChange={handleChange}
                className="user-form-input"
                placeholder="Enter city"
                disabled={isLoading}
              />
            </div>

            <div className="user-form-group">
              <label htmlFor="address.zipcode" className="user-form-label">
                Zip Code
              </label>
              <input
                type="text"
                id="address.zipcode"
                name="address.zipcode"
                value={formData.address.zipcode}
                onChange={handleChange}
                className="user-form-input"
                placeholder="Enter zip code"
                disabled={isLoading}
              />
            </div>
          </div>
        </div>

        <div className="user-form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="user-form-button secondary"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="user-form-button primary"
            disabled={isLoading}
          >
            {isLoading && <div className="user-form-spinner"></div>}
            {isLoading ? 'Saving...' : user ? 'Update User' : 'Create User'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;