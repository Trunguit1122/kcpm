// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface SubScore {
  label: string;
  value: number;
}

interface DetailedFeedback {
  strengths: string[];
  areasForImprovement: string[];
  suggestions: string[];
}

interface ScoringResultResponse {
  success: boolean;
  status?: 'pending' | 'in_progress' | 'completed' | 'failed' | 'submitted';
  score?: {
    skillType: 'speaking' | 'writing';
    overallBand: number;
    confidence?: number;
    subScores: SubScore[];
    feedback: string;
    detailedFeedback?: DetailedFeedback;
    createdAt: string;
  };
  message?: string;
}

// Mock scoring results
const mockScoringResults: Record<string, ScoringResultResponse> = {};

export const scoringApi = {
  // GET /api/scoring/result/:attemptId - Get AI scoring result (Learner/Teacher)
  getResult: async (attemptId: string): Promise<ScoringResultResponse> => {
    await delay(500);
    console.log('[Mock Scoring] Get result for attempt:', attemptId);
    
    // Return cached result if exists
    if (mockScoringResults[attemptId]) {
      return mockScoringResults[attemptId];
    }
    
    // Generate mock result
    const isWriting = Math.random() > 0.5;
    const overallBand = Math.round((Math.random() * 3 + 5) * 2) / 2; // 5.0-8.0 with 0.5 increments
    
    const result: ScoringResultResponse = {
      success: true,
      status: 'completed',
      score: {
        skillType: isWriting ? 'writing' : 'speaking',
        overallBand,
        confidence: 0.85 + Math.random() * 0.1,
        subScores: isWriting 
          ? [
              { label: 'Task Achievement', value: overallBand + (Math.random() - 0.5) },
              { label: 'Coherence & Cohesion', value: overallBand + (Math.random() - 0.5) },
              { label: 'Lexical Resource', value: overallBand + (Math.random() - 0.5) },
              { label: 'Grammatical Range', value: overallBand + (Math.random() - 0.5) },
            ]
          : [
              { label: 'Fluency & Coherence', value: overallBand + (Math.random() - 0.5) },
              { label: 'Lexical Resource', value: overallBand + (Math.random() - 0.5) },
              { label: 'Grammatical Range', value: overallBand + (Math.random() - 0.5) },
              { label: 'Pronunciation', value: overallBand + (Math.random() - 0.5) },
            ],
        feedback: 'Good overall performance. Continue practicing to improve your score.',
        detailedFeedback: {
          strengths: ['Good vocabulary usage', 'Clear structure', 'Relevant examples'],
          areasForImprovement: ['Complex sentence structures', 'Wider range of connectors'],
          suggestions: ['Practice more writing tasks', 'Read more academic articles'],
        },
        createdAt: new Date().toISOString(),
      },
    };
    
    mockScoringResults[attemptId] = result;
    return result;
  },

  // POST /api/scoring/rescore/:attemptId - Request re-scoring for failed attempt
  requestRescore: async (attemptId: string): Promise<{ success: boolean; message: string; jobId?: string }> => {
    await delay(500);
    console.log('[Mock Scoring] Request rescore for attempt:', attemptId);
    
    return {
      success: true,
      message: 'Re-scoring request submitted successfully',
      jobId: 'job-rescore-' + Date.now(),
    };
  },

  // POST /api/scoring/process-jobs - Process pending scoring jobs (Admin only)
  processJobs: async (): Promise<{ processed: number; successful: number; failed: number }> => {
    await delay(1000);
    console.log('[Mock Scoring] Process jobs');
    
    return {
      processed: 5,
      successful: 4,
      failed: 1,
    };
  },
};


