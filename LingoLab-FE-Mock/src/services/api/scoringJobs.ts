// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

type JobStatus = 'pending' | 'processing' | 'completed' | 'failed';

interface ScoringJob {
  id: string;
  attemptId: string;
  status: JobStatus;
  priority: number;
  retryCount: number;
  maxRetries: number;
  errorMessage?: string;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
}

interface CreateJobPayload {
  attemptId: string;
  priority?: number;
}

// Mock scoring jobs
let scoringJobs: ScoringJob[] = [
  {
    id: 'job-001',
    attemptId: 'attempt-001',
    status: 'completed',
    priority: 1,
    retryCount: 0,
    maxRetries: 3,
    createdAt: '2024-03-01T10:00:00Z',
    startedAt: '2024-03-01T10:00:05Z',
    completedAt: '2024-03-01T10:00:30Z',
  },
  {
    id: 'job-002',
    attemptId: 'attempt-002',
    status: 'pending',
    priority: 1,
    retryCount: 0,
    maxRetries: 3,
    createdAt: '2024-03-02T14:00:00Z',
  },
  {
    id: 'job-003',
    attemptId: 'attempt-003',
    status: 'processing',
    priority: 2,
    retryCount: 1,
    maxRetries: 3,
    createdAt: '2024-03-03T09:00:00Z',
    startedAt: '2024-03-03T09:00:10Z',
  },
];

export const scoringJobsApi = {
  // GET /api/scoring-jobs - Get all jobs (Admin)
  getAll: async (): Promise<ScoringJob[]> => {
    await delay(300);
    console.log('[Mock ScoringJobs] Get all jobs');
    return scoringJobs;
  },

  // GET /api/scoring-jobs/:id - Get job by ID (Admin)
  getById: async (id: string): Promise<ScoringJob> => {
    await delay(300);
    console.log('[Mock ScoringJobs] Get job by ID:', id);
    const job = scoringJobs.find(j => j.id === id);
    if (!job) {
      throw new Error('Scoring job not found');
    }
    return job;
  },

  // GET /api/scoring-jobs/attempt/:attemptId - Get attempt job
  getByAttemptId: async (attemptId: string): Promise<ScoringJob> => {
    await delay(300);
    console.log('[Mock ScoringJobs] Get job by attempt ID:', attemptId);
    const job = scoringJobs.find(j => j.attemptId === attemptId);
    if (!job) {
      // Create a mock job for any attempt
      return {
        id: 'job-' + Date.now(),
        attemptId,
        status: 'completed',
        priority: 1,
        retryCount: 0,
        maxRetries: 3,
        createdAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
      };
    }
    return job;
  },

  // POST /api/scoring-jobs - Create job (System)
  create: async (payload: CreateJobPayload): Promise<ScoringJob> => {
    await delay(500);
    console.log('[Mock ScoringJobs] Create job:', payload);
    const newJob: ScoringJob = {
      id: 'job-' + Date.now(),
      attemptId: payload.attemptId,
      status: 'pending',
      priority: payload.priority || 1,
      retryCount: 0,
      maxRetries: 3,
      createdAt: new Date().toISOString(),
    };
    scoringJobs.push(newJob);
    return newJob;
  },

  // PUT /api/scoring-jobs/:id/status/:status - Update job status (System)
  updateStatus: async (id: string, status: JobStatus): Promise<ScoringJob> => {
    await delay(400);
    console.log('[Mock ScoringJobs] Update job status:', id, status);
    const index = scoringJobs.findIndex(j => j.id === id);
    if (index === -1) {
      throw new Error('Scoring job not found');
    }
    scoringJobs[index] = { 
      ...scoringJobs[index], 
      status,
      ...(status === 'processing' && { startedAt: new Date().toISOString() }),
      ...(status === 'completed' && { completedAt: new Date().toISOString() }),
    };
    return scoringJobs[index];
  },

  // PATCH /api/scoring-jobs/:id/retry - Retry failed job (Admin)
  retry: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay(400);
    console.log('[Mock ScoringJobs] Retry job:', id);
    const index = scoringJobs.findIndex(j => j.id === id);
    if (index !== -1) {
      scoringJobs[index] = {
        ...scoringJobs[index],
        status: 'pending',
        retryCount: scoringJobs[index].retryCount + 1,
        errorMessage: undefined,
      };
    }
    return { success: true, message: 'Job queued for retry' };
  },

  // DELETE /api/scoring-jobs/:id - Delete job (Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock ScoringJobs] Delete job:', id);
    scoringJobs = scoringJobs.filter(j => j.id !== id);
  },
};


