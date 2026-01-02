import type { Attempt } from "@/types";
import { mockAttempts } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface CreateAttemptPayload {
  promptId: string;
  skillType: 'speaking' | 'writing';
}

interface UpdateAttemptPayload {
  textContent?: string;
  status?: string;
}

// Mutable copy of attempts
let attempts = [...mockAttempts];

export const attemptsApi = {
  // GET /api/attempts - Get all attempts
  getAll: async (): Promise<Attempt[]> => {
    await delay(300);
    console.log('[Mock Attempts] Get all attempts');
    return attempts;
  },

  // GET /api/attempts/:id - Get attempt by ID
  getById: async (id: string): Promise<Attempt> => {
    await delay(300);
    console.log('[Mock Attempts] Get attempt by ID:', id);
    const attempt = attempts.find(a => a.id === id);
    if (!attempt) {
      throw new Error('Attempt not found');
    }
    return attempt;
  },

  // GET /api/attempts/learner/:learnerId - Get learner's attempts
  getByLearnerId: async (learnerId: string, _limit: number = 100): Promise<Attempt[]> => {
    await delay(300);
    console.log('[Mock Attempts] Get attempts for learner:', learnerId);
    return attempts.filter(a => a.learnerId === learnerId);
  },

  // GET /api/attempts/learner/:learnerId/count - Count learner attempts
  getCountByLearnerId: async (learnerId: string): Promise<{ count: number }> => {
    await delay(200);
    const count = attempts.filter(a => a.learnerId === learnerId).length;
    return { count };
  },

  // POST /api/attempts - Create attempt (Learner)
  create: async (payload: CreateAttemptPayload): Promise<Attempt> => {
    await delay(500);
    console.log('[Mock Attempts] Create attempt:', payload);
    const newAttempt: Attempt = {
      id: 'attempt-' + Date.now(),
      learnerId: 'learner-001',
      promptId: payload.promptId,
      skillType: payload.skillType,
      status: 'in_progress',
      textContent: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    attempts.push(newAttempt);
    return newAttempt;
  },

  // PUT /api/attempts/:id - Update attempt (Learner)
  update: async (id: string, payload: UpdateAttemptPayload): Promise<Attempt> => {
    await delay(400);
    console.log('[Mock Attempts] Update attempt:', id, payload);
    const index = attempts.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error('Attempt not found');
    }
    attempts[index] = { 
      ...attempts[index], 
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    return attempts[index];
  },

  // PUT /api/attempts/:id/submit - Submit attempt (Learner)
  submit: async (id: string): Promise<Attempt> => {
    await delay(500);
    console.log('[Mock Attempts] Submit attempt:', id);
    const index = attempts.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error('Attempt not found');
    }
    attempts[index] = { 
      ...attempts[index], 
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return attempts[index];
  },

  // DELETE /api/attempts/:id - Delete attempt (Learner)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock Attempts] Delete attempt:', id);
    attempts = attempts.filter(a => a.id !== id);
  },
};


