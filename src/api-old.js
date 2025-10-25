// Use Netlify Functions in production, localhost in development
const API_URL = import.meta.env.PROD 
  ? '/.netlify/functions/api/api'
  : 'http://localhost:3001/api';

// User API calls
export const userAPI = {
  register: async (username, email, password) => {
    const response = await fetch(`${API_URL}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  login: async (username, password) => {
    const response = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  getAll: async () => {
    const response = await fetch(`${API_URL}/users`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  }
};

// Task API calls
export const taskAPI = {
  getAll: async (teamId) => {
    const response = await fetch(`${API_URL}/teams/${teamId}/tasks`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  create: async (teamId, title, date, createdBy) => {
    const response = await fetch(`${API_URL}/teams/${teamId}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, date, createdBy })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  toggle: async (taskId) => {
    const response = await fetch(`${API_URL}/tasks/${taskId}/toggle`, {
      method: 'PATCH'
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  delete: async (taskId) => {
    const response = await fetch(`${API_URL}/tasks/${taskId}`, {
      method: 'DELETE'
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  }
};

// Post API calls
export const postAPI = {
  getAll: async (teamId) => {
    const response = await fetch(`${API_URL}/teams/${teamId}/posts`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  create: async (teamId, content, createdBy) => {
    const response = await fetch(`${API_URL}/teams/${teamId}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, createdBy })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  like: async (postId, userId) => {
    const response = await fetch(`${API_URL}/posts/${postId}/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  delete: async (postId, userId) => {
    const response = await fetch(`${API_URL}/posts/${postId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  }
};

// Team API calls
export const teamAPI = {
  create: async (name, number, description, createdBy) => {
    const response = await fetch(`${API_URL}/teams`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, number, description, createdBy })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  getAll: async () => {
    const response = await fetch(`${API_URL}/teams`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  join: async (teamId, userId) => {
    const response = await fetch(`${API_URL}/teams/${teamId}/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  leave: async (teamId, userId) => {
    const response = await fetch(`${API_URL}/teams/${teamId}/leave`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  },

  delete: async (teamId, userId) => {
    const response = await fetch(`${API_URL}/teams/${teamId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  }
};
