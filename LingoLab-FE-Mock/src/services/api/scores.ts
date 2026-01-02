import type { Score, AverageBandStats, ScoreDistribution } from "@/types";
import { mockScores } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mutable copy of scores
let scores = [...mockScores];

export const scoresApi = {
  // GET /api/scores - Get all scores
  getAll: async (): Promise<Score[]> => {
    await delay(300);
    console.log('[Mock Scores] Get all scores');
    return scores;
  },

  // GET /api/scores/:id - Get score by ID
  getById: async (id: string): Promise<Score> => {
    await delay(300);
    console.log('[Mock Scores] Get score by ID:', id);
    const score = scores.find(s => s.id === id);
    if (!score) {
      throw new Error('Score not found');
    }
    return score;
  },

  // GET /api/scores/attempt/:attemptId - Get attempt scores
  getByAttemptId: async (attemptId: string): Promise<Score | Score[]> => {
    await delay(300);
    console.log('[Mock Scores] Get score by attempt ID:', attemptId);
    const attemptScores = scores.filter(s => s.attemptId === attemptId);
    if (attemptScores.length === 1) {
      return attemptScores[0];
    }
    return attemptScores;
  },

  // GET /api/scores/stats/average-band - Get average band stats
  getAverageBand: async (): Promise<AverageBandStats> => {
    await delay(300);
    console.log('[Mock Scores] Get average band stats');
    
    const totalScores = scores.length;
    const avgBand = totalScores > 0 
      ? scores.reduce((sum, s) => sum + s.overallBand, 0) / totalScores 
      : 0;
    
    return {
      overall: Math.round(avgBand * 10) / 10,
      speaking: 6.5,
      writing: 6.0,
      count: totalScores,
      bySkillType: {
        speaking: 6.5,
        writing: 6.0,
      },
    };
  },

  // GET /api/scores/stats/distribution - Get score distribution
  getDistribution: async (): Promise<ScoreDistribution[]> => {
    await delay(300);
    console.log('[Mock Scores] Get score distribution');
    
    return [
      { band: 4.5, count: 2 },
      { band: 5.5, count: 5 },
      { band: 6.5, count: 8 },
      { band: 7.5, count: 4 },
      { band: 8.5, count: 1 },
    ];
  },

  // POST /api/scores - Create score (Teacher/System)
  create: async (score: Omit<Score, 'id' | 'createdAt'>): Promise<Score> => {
    await delay(500);
    console.log('[Mock Scores] Create score:', score);
    const newScore: Score = {
      ...score,
      id: 'score-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    scores.push(newScore);
    return newScore;
  },

  // PUT /api/scores/:id - Update score (Teacher/Admin)
  update: async (id: string, scoreData: Partial<Score>): Promise<Score> => {
    await delay(400);
    console.log('[Mock Scores] Update score:', id, scoreData);
    const index = scores.findIndex(s => s.id === id);
    if (index === -1) {
      throw new Error('Score not found');
    }
    scores[index] = { ...scores[index], ...scoreData };
    return scores[index];
  },

  // DELETE /api/scores/:id - Delete score (Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock Scores] Delete score:', id);
    scores = scores.filter(s => s.id !== id);
  },
};


