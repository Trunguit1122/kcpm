import type { LearnerProfile } from "@/types";
import { mockLearnerProfiles } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface CreateLearnerProfilePayload {
  targetBand?: number;
  currentBand?: number;
  nativeLanguage?: string;
  learningGoals?: string;
}

// Mutable copy of profiles
let profiles = [...mockLearnerProfiles];

export const learnerProfilesApi = {
  // GET /api/learner-profiles - Get all profiles
  getAll: async (): Promise<LearnerProfile[]> => {
    await delay(300);
    console.log('[Mock LearnerProfiles] Get all profiles');
    return profiles;
  },

  // GET /api/learner-profiles/:id - Get profile by ID
  getById: async (id: string): Promise<LearnerProfile> => {
    await delay(300);
    console.log('[Mock LearnerProfiles] Get profile by ID:', id);
    const profile = profiles.find(p => p.id === id);
    if (!profile) {
      throw new Error('Profile not found');
    }
    return profile;
  },

  // GET /api/learner-profiles/user/:userId - Get user's profile
  getByUserId: async (userId: string): Promise<LearnerProfile> => {
    await delay(300);
    console.log('[Mock LearnerProfiles] Get profile by user ID:', userId);
    const profile = profiles.find(p => p.userId === userId);
    if (!profile) {
      // Create a default profile
      return {
        id: 'profile-' + Date.now(),
        userId: userId,
        targetBand: 7.0,
        currentBand: 5.5,
        nativeLanguage: 'Vietnamese',
        learningGoals: 'Improve IELTS score',
        createdAt: new Date().toISOString(),
      };
    }
    return profile;
  },

  // POST /api/learner-profiles - Create profile (Learner)
  create: async (payload: CreateLearnerProfilePayload): Promise<LearnerProfile> => {
    await delay(500);
    console.log('[Mock LearnerProfiles] Create profile:', payload);
    const newProfile: LearnerProfile = {
      id: 'profile-' + Date.now(),
      userId: 'learner-001',
      targetBand: payload.targetBand || 7.0,
      currentBand: payload.currentBand || 5.0,
      nativeLanguage: payload.nativeLanguage || 'Vietnamese',
      learningGoals: payload.learningGoals || '',
      createdAt: new Date().toISOString(),
    };
    profiles.push(newProfile);
    return newProfile;
  },

  // PUT /api/learner-profiles/:id - Update profile (Learner)
  update: async (id: string, payload: Partial<CreateLearnerProfilePayload>): Promise<LearnerProfile> => {
    await delay(400);
    console.log('[Mock LearnerProfiles] Update profile:', id, payload);
    const index = profiles.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Profile not found');
    }
    profiles[index] = { ...profiles[index], ...payload };
    return profiles[index];
  },

  // DELETE /api/learner-profiles/:id - Delete profile (Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock LearnerProfiles] Delete profile:', id);
    profiles = profiles.filter(p => p.id !== id);
  },
};


