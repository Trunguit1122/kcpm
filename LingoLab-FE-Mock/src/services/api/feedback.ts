import type { Feedback, FeedbackType } from "@/types";
import { mockFeedback } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface CreateFeedbackPayload {
  attemptId: string;
  feedbackType: FeedbackType;
  content: string;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string[];
}

// Mutable copy of feedback
let feedbackList = [...mockFeedback];

export const feedbackApi = {
  // GET /api/feedback - Get all feedback
  getAll: async (): Promise<Feedback[]> => {
    await delay(300);
    console.log('[Mock Feedback] Get all feedback');
    return feedbackList;
  },

  // GET /api/feedback/:id - Get feedback by ID
  getById: async (id: string): Promise<Feedback> => {
    await delay(300);
    console.log('[Mock Feedback] Get feedback by ID:', id);
    const feedback = feedbackList.find(f => f.id === id);
    if (!feedback) {
      throw new Error('Feedback not found');
    }
    return feedback;
  },

  // GET /api/feedback/attempt/:attemptId - Get attempt feedback
  getByAttemptId: async (attemptId: string): Promise<Feedback[]> => {
    await delay(300);
    console.log('[Mock Feedback] Get feedback by attempt ID:', attemptId);
    return feedbackList.filter(f => f.attemptId === attemptId);
  },

  // POST /api/feedback - Create feedback (Teacher)
  create: async (payload: CreateFeedbackPayload): Promise<Feedback> => {
    await delay(500);
    console.log('[Mock Feedback] Create feedback:', payload);
    const newFeedback: Feedback = {
      id: 'feedback-' + Date.now(),
      attemptId: payload.attemptId,
      type: payload.feedbackType,
      content: payload.content,
      createdAt: new Date().toISOString(),
    };
    feedbackList.push(newFeedback);
    return newFeedback;
  },

  // PUT /api/feedback/:id - Update feedback (Teacher)
  update: async (id: string, feedbackData: Partial<Feedback>): Promise<Feedback> => {
    await delay(400);
    console.log('[Mock Feedback] Update feedback:', id, feedbackData);
    const index = feedbackList.findIndex(f => f.id === id);
    if (index === -1) {
      throw new Error('Feedback not found');
    }
    feedbackList[index] = { ...feedbackList[index], ...feedbackData };
    return feedbackList[index];
  },

  // DELETE /api/feedback/:id - Delete feedback (Teacher/Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock Feedback] Delete feedback:', id);
    feedbackList = feedbackList.filter(f => f.id !== id);
  },
};


