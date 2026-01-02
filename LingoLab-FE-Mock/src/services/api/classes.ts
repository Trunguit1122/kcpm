import type { Class, User } from "@/types";
import { mockClasses, mockUsers } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface CreateClassPayload {
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
}

interface EnrollByCodePayload {
  classCode: string;
}

// Mutable copy of classes for CRUD operations
let classes = [...mockClasses];

export const classesApi = {
  // GET /api/classes - Get all classes (Admin)
  getAll: async (): Promise<Class[]> => {
    await delay(300);
    console.log('[Mock Classes] Get all classes');
    return classes;
  },

  // GET /api/classes/:id - Get class by ID
  getById: async (id: string): Promise<Class> => {
    await delay(300);
    console.log('[Mock Classes] Get class by ID:', id);
    const cls = classes.find(c => c.id === id);
    if (!cls) {
      throw new Error('Class not found');
    }
    return cls;
  },

  // POST /api/classes - Create class (Teacher)
  create: async (payload: CreateClassPayload): Promise<Class> => {
    await delay(500);
    console.log('[Mock Classes] Create class:', payload);
    const newClass: Class = {
      id: 'class-' + Date.now(),
      name: payload.name,
      description: payload.description || '',
      code: 'CODE-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      teacherId: 'teacher-001',
      teacher: mockUsers[0],
      startDate: payload.startDate || new Date().toISOString(),
      endDate: payload.endDate || '',
      learners: [],
      learnerCount: 0,
      maxLearners: 30,
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    classes.push(newClass);
    return newClass;
  },

  // PUT /api/classes/:id - Update class (Teacher)
  update: async (id: string, payload: Partial<CreateClassPayload>): Promise<Class> => {
    await delay(400);
    console.log('[Mock Classes] Update class:', id, payload);
    const index = classes.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Class not found');
    }
    classes[index] = { ...classes[index], ...payload };
    return classes[index];
  },

  // DELETE /api/classes/:id - Delete class (Teacher/Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock Classes] Delete class:', id);
    classes = classes.filter(c => c.id !== id);
  },

  // POST /api/classes/:id/enroll - Enroll in class (Learner)
  enroll: async (_classId: string): Promise<{ success: boolean; message: string }> => {
    await delay(400);
    console.log('[Mock Classes] Enroll in class');
    return { success: true, message: 'Successfully enrolled in class' };
  },

  // POST /api/classes/enroll-by-code/:learnerId - Enroll by code (Learner)
  enrollByCode: async (_learnerId: string, _payload: EnrollByCodePayload): Promise<{ success: boolean; message: string }> => {
    await delay(400);
    console.log('[Mock Classes] Enroll by code');
    return { success: true, message: 'Successfully enrolled in class' };
  },

  // POST /api/classes/:id/remove-learner - Remove learner from class (Teacher)
  removeLearner: async (_classId: string, _learnerId: string): Promise<{ success: boolean; message: string }> => {
    await delay(400);
    console.log('[Mock Classes] Remove learner');
    return { success: true, message: 'Successfully removed learner from class' };
  },

  // Get class learners
  getLearners: async (classId: string): Promise<User[]> => {
    await delay(300);
    console.log('[Mock Classes] Get learners for class:', classId);
    const cls = classes.find(c => c.id === classId);
    return cls?.learners || [];
  },
};


