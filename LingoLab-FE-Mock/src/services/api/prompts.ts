import type { Prompt, SkillType, Difficulty } from "@/types";
import { mockPrompts } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface GetPromptsParams {
  page?: number;
  limit?: number;
  skillType?: SkillType;
  difficulty?: Difficulty;
  topicId?: string;
}

interface PromptsResponse {
  data: Prompt[];
  meta: {
    limit: number;
    offset: number;
    total: number;
    pages: number;
    currentPage: number;
    hasMore: boolean;
  };
}

interface CreatePromptPayload {
  skillType: 'speaking' | 'writing';
  content: string;
  difficulty: 'easy' | 'medium' | 'hard';
  prepTime: number;
  responseTime: number;
  description?: string;
  followUpQuestions?: string;
}

// Mutable copy of prompts
let prompts = [...mockPrompts];

export const promptsApi = {
  // GET /api/prompts - Get prompts with pagination and filters (public)
  getAll: async (params?: GetPromptsParams): Promise<PromptsResponse> => {
    await delay(300);
    console.log('[Mock Prompts] Get all prompts:', params);
    
    let filtered = [...prompts];
    
    if (params?.skillType) {
      filtered = filtered.filter(p => p.skillType === params.skillType);
    }
    if (params?.difficulty) {
      filtered = filtered.filter(p => p.difficulty === params.difficulty);
    }
    if (params?.topicId) {
      filtered = filtered.filter(p => p.topicId === params.topicId);
    }
    
    const page = params?.page || 1;
    const limit = params?.limit || 20;
    const offset = (page - 1) * limit;
    const paginatedData = filtered.slice(offset, offset + limit);
    
    return {
      data: paginatedData,
      meta: {
        limit,
        offset,
        total: filtered.length,
        pages: Math.ceil(filtered.length / limit),
        currentPage: page,
        hasMore: offset + limit < filtered.length,
      },
    };
  },

  // GET /api/prompts/:id - Get prompt by ID (public)
  getById: async (id: string): Promise<Prompt> => {
    await delay(300);
    console.log('[Mock Prompts] Get prompt by ID:', id);
    const prompt = prompts.find(p => p.id === id);
    if (!prompt) {
      throw new Error('Prompt not found');
    }
    return prompt;
  },

  // POST /api/prompts - Create prompt (Teacher/Admin)
  create: async (promptData: CreatePromptPayload): Promise<Prompt> => {
    await delay(500);
    console.log('[Mock Prompts] Create prompt:', promptData);
    const newPrompt: Prompt = {
      id: 'prompt-' + Date.now(),
      title: promptData.description || 'New Prompt',
      content: promptData.content,
      description: promptData.description || '',
      skillType: promptData.skillType,
      difficulty: promptData.difficulty,
      prepTime: promptData.prepTime,
      responseTime: promptData.responseTime,
      createdAt: new Date().toISOString(),
    };
    prompts.push(newPrompt);
    return newPrompt;
  },

  // PUT /api/prompts/:id - Update prompt (Teacher/Admin)
  update: async (id: string, promptData: Partial<Prompt>): Promise<Prompt> => {
    await delay(400);
    console.log('[Mock Prompts] Update prompt:', id, promptData);
    const index = prompts.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Prompt not found');
    }
    prompts[index] = { ...prompts[index], ...promptData };
    return prompts[index];
  },

  // DELETE /api/prompts/:id - Delete prompt (Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock Prompts] Delete prompt:', id);
    prompts = prompts.filter(p => p.id !== id);
  },
};


