// utils/api.js
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api';

export const getProperties = async () => {
  const response = await fetch(`${API_BASE_URL}/properties`);
  if (!response.ok) throw new Error('Failed to fetch properties');
  return response.json();
};

export const getProperty = async (id) => {
  const response = await fetch(`${API_BASE_URL}/properties/${id}`);
  if (!response.ok) throw new Error('Failed to fetch property');
  return response.json();
};

export const createProperty = async (property) => {
  const response = await fetch(`${API_BASE_URL}/properties`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(property),
  });
  if (!response.ok) throw new Error('Failed to create property');
  return response.json();
};

export const updateProperty = async (id, property) => {
  const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(property),
  });
  if (!response.ok) throw new Error('Failed to update property');
  return response.json();
};

export const deleteProperty = async (id) => {
  const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete property');
  return response.json();
};