/**
 * API Service for JSONPlaceholder User Management
 * This module handles all HTTP requests to the JSONPlaceholder API
 * for CRUD operations on user data.
 */

const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Generic function to handle API requests with error handling
 * @param {string} url - The API endpoint
 * @param {object} options - Fetch options (method, headers, body, etc.)
 * @returns {Promise} - Promise resolving to response data
 */
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw new Error(`API request failed: ${error.message}`);
  }
};

/**
 * Fetch all users from the API
 * @returns {Promise<Array>} - Array of user objects
 */
export const fetchUsers = async () => {
  return await apiRequest(`${BASE_URL}/users`);
};

/**
 * Fetch a single user by ID
 * @param {number} id - User ID
 * @returns {Promise<Object>} - User object
 */
export const fetchUserById = async (id) => {
  return await apiRequest(`${BASE_URL}/users/${id}`);
};

/**
 * Create a new user
 * @param {object} userData - User data to create
 * @returns {Promise<Object>} - Created user object
 */
export const createUser = async (userData) => {
  return await apiRequest(`${BASE_URL}/users`, {
    method: 'POST',
    body: JSON.stringify(userData),
  });
};

/**
 * Update an existing user
 * @param {number} id - User ID to update
 * @param {object} userData - Updated user data
 * @returns {Promise<Object>} - Updated user object
 */
export const updateUser = async (id, userData) => {
  return await apiRequest(`${BASE_URL}/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  });
};

/**
 * Delete a user
 * @param {number} id - User ID to delete
 * @returns {Promise<Object>} - Response from delete operation
 */
export const deleteUser = async (id) => {
  return await apiRequest(`${BASE_URL}/users/${id}`, {
    method: 'DELETE',
  });
};