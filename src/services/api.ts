import type { User } from '@/types/user';

const API_URL = 'https://dummyjson.com';

export const getUsers = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  try {
    const response = await fetch(`${API_URL}/users?limit=${limit}&skip=${skip}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API call failed: ${errorData.message || response.statusText}`);
    }
    
    const data = await response.json();
    
    return {
      data: data.users,
      total: data.total,
      page: page,
      limit: data.limit
    };

  } catch (error) {
    console.error('Failed to fetch users:', error);
    return { data: [], total: 0, page: 1, limit: 10 };
  }
};

export const getUser = async (userId: number) => {
  try {
    const response = await fetch(`${API_URL}/users/${userId}`);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API call failed: ${errorData.message || response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch user ${userId}:`, error);
    throw error;
  }
};

export const deleteUser = async (userId: number) => {
  try {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API call failed: ${errorData.message || response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to delete user ${userId}:`, error);
    throw error;
  }
};

export const createUser = async (userData: Partial<Omit<User, 'id'>>) => {
  try {
    const response = await fetch(`${API_URL}/users/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API call failed: ${errorData.message || response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Failed to create user:', error);
    throw error;
  }
};

export const updateUser = async (userId: number, userData: Partial<Omit<User, 'id'>>) => {
  try {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API call failed: ${errorData.message || response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to update user ${userId}:`, error);
    throw error;
  }
};

export const searchUsers = async (query: string, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  try {
    const response = await fetch(`${API_URL}/users/search?q=${query}&limit=${limit}&skip=${skip}`);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API call failed: ${errorData.message || response.statusText}`);
    }

    const data = await response.json();
    
    return {
      data: data.users,
      total: data.total,
      page: page,
      limit: data.limit
    };
  } catch (error) {
    console.error(`Failed to search users for query "${query}":`, error);
    return { data: [], total: 0, page: 1, limit: 10 };
  }
};
