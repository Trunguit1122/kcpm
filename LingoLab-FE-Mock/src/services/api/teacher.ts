import type { Class, User, Attempt } from "@/types";
import { mockClasses, mockUsers, mockAttempts, mockScores } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface CreateClassPayload {
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
}

interface EvaluateAttemptPayload {
  overallBand: number;
  taskAchievement?: number;
  coherenceCohesion?: number;
  lexicalResource?: number;
  grammaticalRange?: number;
  fluencyCoherence?: number;
  pronunciation?: number;
  feedback?: string;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string[];
}

export interface LearnerProgress {
  learnerId: string;
  totalAttempts: number;
  completedAttempts: number;
  averageBand: number;
  overallAverage?: number;
  writingAverage?: number;
  speakingAverage?: number;
  bySkillType: {
    speaking?: { count: number; averageBand: number };
    writing?: { count: number; averageBand: number };
  };
}

export const teacherApi = {
  // GET /api/teacher/classes - Get teacher's classes
  getClasses: async (): Promise<Class[]> => {
    await delay(300);
    console.log('[Mock Teacher] Get classes');
    return mockClasses.filter(c => c.teacherId === 'teacher-001' || c.teacherId === 'teacher-002');
  },

  // POST /api/teacher/classes - Create new class
  createClass: async (payload: CreateClassPayload): Promise<Class> => {
    await delay(500);
    console.log('[Mock Teacher] Create class:', payload);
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
    return newClass;
  },

  // GET /api/teacher/learners - Get all learners in teacher's classes
  getLearners: async (): Promise<User[]> => {
    await delay(300);
    console.log('[Mock Teacher] Get learners');
    return mockUsers.filter(u => u.role === 'learner');
  },

  // GET /api/teacher/learners/:learnerId - Get learner details
  getLearnerById: async (learnerId: string): Promise<User> => {
    await delay(300);
    console.log('[Mock Teacher] Get learner by ID:', learnerId);
    const learner = mockUsers.find(u => u.id === learnerId);
    if (!learner) {
      throw new Error('Learner not found');
    }
    return learner;
  },

  // GET /api/teacher/learners/:learnerId/history - Get learner practice history
  getLearnerHistory: async (learnerId: string): Promise<Attempt[]> => {
    await delay(300);
    console.log('[Mock Teacher] Get learner history:', learnerId);
    return mockAttempts.filter(a => a.learnerId === learnerId);
  },

  // GET /api/teacher/learners/:learnerId/progress - Get learner progress
  getLearnerProgress: async (learnerId: string): Promise<LearnerProgress> => {
    await delay(300);
    console.log('[Mock Teacher] Get learner progress:', learnerId);
    
    const learnerAttempts = mockAttempts.filter(a => a.learnerId === learnerId);
    const learnerScores = mockScores.filter(s => 
      learnerAttempts.some(a => a.id === s.attemptId)
    );
    
    const speakingScores = learnerScores.filter(s => {
      const attempt = learnerAttempts.find(a => a.id === s.attemptId);
      return attempt?.skillType === 'speaking';
    });
    
    const writingScores = learnerScores.filter(s => {
      const attempt = learnerAttempts.find(a => a.id === s.attemptId);
      return attempt?.skillType === 'writing';
    });
    
    const avgSpeaking = speakingScores.length > 0 
      ? speakingScores.reduce((sum, s) => sum + s.overallBand, 0) / speakingScores.length
      : 0;
    
    const avgWriting = writingScores.length > 0
      ? writingScores.reduce((sum, s) => sum + s.overallBand, 0) / writingScores.length
      : 0;
    
    const overallAvg = learnerScores.length > 0
      ? learnerScores.reduce((sum, s) => sum + s.overallBand, 0) / learnerScores.length
      : 0;
    
    return {
      learnerId,
      totalAttempts: learnerAttempts.length,
      completedAttempts: learnerAttempts.filter(a => a.status === 'scored').length,
      averageBand: overallAvg,
      overallAverage: overallAvg,
      writingAverage: avgWriting,
      speakingAverage: avgSpeaking,
      bySkillType: {
        speaking: { count: speakingScores.length, averageBand: avgSpeaking },
        writing: { count: writingScores.length, averageBand: avgWriting },
      },
    };
  },

  // GET /api/teacher/attempts/:attemptId - Get attempt details
  getAttemptById: async (attemptId: string): Promise<Attempt> => {
    await delay(300);
    console.log('[Mock Teacher] Get attempt by ID:', attemptId);
    const attempt = mockAttempts.find(a => a.id === attemptId);
    if (!attempt) {
      throw new Error('Attempt not found');
    }
    return attempt;
  },

  // POST /api/teacher/attempts/:attemptId/evaluate - Evaluate attempt
  evaluateAttempt: async (attemptId: string, payload: EvaluateAttemptPayload): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    console.log('[Mock Teacher] Evaluate attempt:', attemptId, payload);
    return { success: true, message: 'Attempt evaluated successfully' };
  },

  // POST /api/teacher/learners/:learnerId/export - Export learner report
  exportLearnerReport: async (learnerId: string): Promise<Blob> => {
    await delay(800);
    console.log('[Mock Teacher] Export learner report:', learnerId);
    // Return a mock PDF blob
    const pdfContent = '%PDF-1.4 mock content';
    return new Blob([pdfContent], { type: 'application/pdf' });
  },

  // POST /api/teacher/classes/:classId/learners - Add learners to class
  addLearnersToClass: async (classId: string, learnerIds: string[]): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    console.log('[Mock Teacher] Add learners to class:', classId, learnerIds);
    return { success: true, message: `Added ${learnerIds.length} learners to class` };
  },
};


