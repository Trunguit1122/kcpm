import type { Prompt, Attempt, SkillType, Difficulty } from "@/types";
import { mockPrompts, mockAttempts } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface GetPracticePromptsParams {
  skillType?: SkillType;
  difficulty?: Difficulty;
  topicId?: string;
  page?: number;
  limit?: number;
}

interface StartPracticeResponse {
  success: boolean;
  attemptId: string;
  promptId: string;
  promptContent: string;
  skillType: 'speaking' | 'writing';
  prepTime: number;
  responseTime: number;
  startedAt: string;
  message?: string;
}

interface SubmitAttemptResponse {
  success: boolean;
  message?: string;
  attemptId: string;
  status: string;
  scoringJobId?: string;
  estimatedWaitTime?: number;
}

// Mutable mock state
let activeAttempt: Attempt | null = null;

export const practiceApi = {
  // GET /api/practice/prompts - Get practice prompts (Learner)
  getPrompts: async (params?: GetPracticePromptsParams): Promise<{ data: Prompt[]; meta: { total: number } }> => {
    await delay(300);
    console.log('[Mock Practice] Get prompts:', params);
    
    let filtered = [...mockPrompts];
    
    if (params?.skillType) {
      filtered = filtered.filter(p => p.skillType === params.skillType);
    }
    if (params?.difficulty) {
      filtered = filtered.filter(p => p.difficulty === params.difficulty);
    }
    if (params?.topicId) {
      filtered = filtered.filter(p => p.topicId === params.topicId);
    }
    
    return {
      data: filtered,
      meta: { total: filtered.length }
    };
  },

  // GET /api/practice/history - Get practice history (Learner)
  getHistory: async (): Promise<Attempt[]> => {
    await delay(300);
    console.log('[Mock Practice] Get history');
    return mockAttempts.filter(a => a.status === 'scored' || a.status === 'submitted');
  },

  // POST /api/practice/speaking/start - Start speaking practice (Learner)
  startSpeaking: async (promptId: string): Promise<StartPracticeResponse> => {
    await delay(500);
    console.log('[Mock Practice] Start speaking:', promptId);
    
    const prompt = mockPrompts.find(p => p.id === promptId);
    const attemptId = 'attempt-' + Date.now();
    
    activeAttempt = {
      id: attemptId,
      learnerId: 'learner-001',
      promptId,
      prompt,
      skillType: 'speaking',
      status: 'in_progress',
      createdAt: new Date().toISOString(),
      startedAt: new Date().toISOString(),
    };
    
    return {
      success: true,
      attemptId,
      promptId,
      promptContent: prompt?.content || '',
      skillType: 'speaking',
      prepTime: prompt?.prepTime || 60,
      responseTime: prompt?.responseTime || 120,
      startedAt: new Date().toISOString(),
    };
  },

  // GET /api/practice/speaking/:attemptId/recordings - Get recordings for an attempt
  getAttemptRecordings: async (_attemptId: string): Promise<{ id: string; fileName: string; storageUrl: string }[]> => {
    await delay(300);
    console.log('[Mock Practice] Get recordings');
    return [
      { id: 'rec-1', fileName: 'recording-1.webm', storageUrl: '/mock/recording1.webm' },
      { id: 'rec-2', fileName: 'recording-2.webm', storageUrl: '/mock/recording2.webm' },
    ];
  },

  // POST /api/practice/writing/start - Start writing practice (Learner)
  startWriting: async (promptId: string): Promise<StartPracticeResponse> => {
    await delay(500);
    console.log('[Mock Practice] Start writing:', promptId);
    
    const prompt = mockPrompts.find(p => p.id === promptId);
    const attemptId = 'attempt-' + Date.now();
    
    activeAttempt = {
      id: attemptId,
      learnerId: 'learner-001',
      promptId,
      prompt,
      skillType: 'writing',
      status: 'in_progress',
      textContent: '',
      createdAt: new Date().toISOString(),
      startedAt: new Date().toISOString(),
    };
    
    return {
      success: true,
      attemptId,
      promptId,
      promptContent: prompt?.content || '',
      skillType: 'writing',
      prepTime: 0,
      responseTime: 2400, // 40 minutes
      startedAt: new Date().toISOString(),
    };
  },

  // GET /api/practice/writing/active - Get active writing session (Learner)
  getActiveWritingSession: async (): Promise<Attempt | null> => {
    await delay(200);
    console.log('[Mock Practice] Get active writing session');
    if (activeAttempt && activeAttempt.skillType === 'writing' && activeAttempt.status === 'in_progress') {
      return activeAttempt;
    }
    return null;
  },

  // PUT /api/practice/writing/:attemptId/content - Update writing content (Learner)
  updateWritingContent: async (attemptId: string, content: string): Promise<{ success: boolean; message: string }> => {
    await delay(200);
    console.log('[Mock Practice] Update writing content:', attemptId);
    if (activeAttempt && activeAttempt.id === attemptId) {
      activeAttempt.textContent = content;
    }
    return { success: true, message: 'Content saved' };
  },

  // POST /api/practice/speaking/submit - Submit speaking attempt (Learner)
  submitSpeaking: async (attemptId: string, payload: { selectedRecordingId: string }): Promise<SubmitAttemptResponse> => {
    await delay(800);
    console.log('[Mock Practice] Submit speaking:', attemptId, payload);
    
    if (activeAttempt && activeAttempt.id === attemptId) {
      activeAttempt.status = 'submitted';
      activeAttempt.submittedAt = new Date().toISOString();
    }
    
    return {
      success: true,
      message: 'Speaking attempt submitted successfully',
      attemptId,
      status: 'submitted',
      scoringJobId: 'job-' + Date.now(),
      estimatedWaitTime: 30,
    };
  },

  // POST /api/practice/writing/submit - Submit writing attempt (Learner)
  submitWriting: async (attemptId: string): Promise<SubmitAttemptResponse> => {
    await delay(800);
    console.log('[Mock Practice] Submit writing:', attemptId);
    
    if (activeAttempt && activeAttempt.id === attemptId) {
      activeAttempt.status = 'submitted';
      activeAttempt.submittedAt = new Date().toISOString();
    }
    
    return {
      success: true,
      message: 'Writing attempt submitted successfully',
      attemptId,
      status: 'submitted',
      scoringJobId: 'job-' + Date.now(),
      estimatedWaitTime: 60,
    };
  },

  // DELETE /api/practice/session/:attemptId - Delete practice session (Learner)
  deleteSession: async (attemptId: string): Promise<void> => {
    await delay(400);
    console.log('[Mock Practice] Delete session:', attemptId);
    if (activeAttempt && activeAttempt.id === attemptId) {
      activeAttempt = null;
    }
  },

  // POST /api/practice/compare - Compare attempts (Learner)
  compareAttempts: async (attemptIds: string[]): Promise<unknown> => {
    await delay(500);
    console.log('[Mock Practice] Compare attempts:', attemptIds);
    return {
      success: true,
      comparison: attemptIds.map(id => ({
        attemptId: id,
        score: Math.random() * 3 + 5, // Random score 5-8
      })),
    };
  },

  // POST /api/practice/retake - Retake practice (Learner) - UC26
  retakePractice: async (originalAttemptId: string): Promise<{ success: boolean; message?: string; newAttemptId?: string; promptId?: string }> => {
    await delay(500);
    console.log('[Mock Practice] Retake practice:', originalAttemptId);
    
    const original = mockAttempts.find(a => a.id === originalAttemptId);
    const newAttemptId = 'attempt-retake-' + Date.now();
    
    return {
      success: true,
      message: 'New practice session created',
      newAttemptId,
      promptId: original?.promptId || 'prompt-001',
    };
  },
};


