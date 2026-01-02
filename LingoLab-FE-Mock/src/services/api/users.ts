import type { User } from "@/types";
import { mockUsers } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mutable copy of users
let users = [...mockUsers];

export const usersApi = {
  // GET /api/users - Get all users (Admin)
  getAll: async (): Promise<User[]> => {
    await delay(300);
    console.log('[Mock Users] Get all users');
    return users;
  },

  // GET /api/users/:id - Get user by ID (Admin)
  getById: async (id: string): Promise<User> => {
    await delay(300);
    console.log('[Mock Users] Get user by ID:', id);
    const user = users.find(u => u.id === id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  },

  // GET /api/users/role/learners - Get all learners (Admin)
  getLearners: async (): Promise<User[]> => {
    await delay(300);
    console.log('[Mock Users] Get all learners');
    return users.filter(u => u.role === 'learner');
  },

  // GET /api/users/role/teachers - Get all teachers (Admin)
  getTeachers: async (): Promise<User[]> => {
    await delay(300);
    console.log('[Mock Users] Get all teachers');
    return users.filter(u => u.role === 'teacher');
  },

  // GET /api/users/by-email/:email - Get user by email (Admin)
  getByEmail: async (email: string): Promise<User> => {
    await delay(300);
    console.log('[Mock Users] Get user by email:', email);
    const user = users.find(u => u.email === email);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  },

  // PUT /api/users/:id - Update user (Admin)
  update: async (id: string, userData: Partial<User>): Promise<User> => {
    await delay(400);
    console.log('[Mock Users] Update user:', id, userData);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
      throw new Error('User not found');
    }
    users[index] = { ...users[index], ...userData };
    return users[index];
  },

  // DELETE /api/users/:id - Delete user (Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock Users] Delete user:', id);
    users = users.filter(u => u.id !== id);
  },

  // PUT /api/users/:id/lock - Lock user account (Admin)
  lock: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay(400);
    console.log('[Mock Users] Lock user:', id);
    return { success: true, message: 'User account locked' };
  },

  // PUT /api/users/:id/unlock - Unlock user account (Admin)
  unlock: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay(400);
    console.log('[Mock Users] Unlock user:', id);
    return { success: true, message: 'User account unlocked' };
  },
};


