import type { Topic } from "@/types";
import { mockTopics } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mutable copy of topics
let topics = [...mockTopics];

export const topicsApi = {
  // GET /api/topics - Get all topics (public)
  getAll: async (): Promise<Topic[]> => {
    await delay(300);
    console.log('[Mock Topics] Get all topics');
    return topics;
  },

  // GET /api/topics/:id - Get topic by ID (public)
  getById: async (id: string): Promise<Topic> => {
    await delay(300);
    console.log('[Mock Topics] Get topic by ID:', id);
    const topic = topics.find(t => t.id === id);
    if (!topic) {
      throw new Error('Topic not found');
    }
    return topic;
  },

  // POST /api/topics - Create topic (Teacher/Admin)
  create: async (topicData: Omit<Topic, 'id' | 'createdAt'>): Promise<Topic> => {
    await delay(500);
    console.log('[Mock Topics] Create topic:', topicData);
    const newTopic: Topic = {
      id: 'topic-' + Date.now(),
      name: topicData.name,
      description: topicData.description || '',
    };
    topics.push(newTopic);
    return newTopic;
  },

  // PUT /api/topics/:id - Update topic (Teacher/Admin)
  update: async (id: string, topicData: Partial<Topic>): Promise<Topic> => {
    await delay(400);
    console.log('[Mock Topics] Update topic:', id, topicData);
    const index = topics.findIndex(t => t.id === id);
    if (index === -1) {
      throw new Error('Topic not found');
    }
    topics[index] = { ...topics[index], ...topicData };
    return topics[index];
  },

  // DELETE /api/topics/:id - Delete topic (Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock Topics] Delete topic:', id);
    topics = topics.filter(t => t.id !== id);
  },
};


