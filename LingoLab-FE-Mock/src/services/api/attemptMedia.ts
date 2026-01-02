// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

type MediaType = 'audio' | 'video';

interface AttemptMedia {
  id: string;
  attemptId: string;
  mediaType: MediaType;
  storageUrl: string;
  fileName: string;
  duration?: number;
  fileSize?: number;
  mimeType?: string;
  uploadedAt: string;
}

interface CreateAttemptMediaPayload {
  attemptId: string;
  mediaType: MediaType;
  storageUrl: string;
  fileName: string;
  duration?: number;
  fileSize?: number;
  mimeType?: string;
}

// Mock attempt media storage
let attemptMediaList: AttemptMedia[] = [
  {
    id: 'media-001',
    attemptId: 'attempt-001',
    mediaType: 'audio',
    storageUrl: '/mock/recordings/recording1.webm',
    fileName: 'recording1.webm',
    duration: 120,
    fileSize: 1024000,
    mimeType: 'audio/webm',
    uploadedAt: '2024-03-01T10:15:00Z',
  },
  {
    id: 'media-002',
    attemptId: 'attempt-002',
    mediaType: 'audio',
    storageUrl: '/mock/recordings/recording2.webm',
    fileName: 'recording2.webm',
    duration: 90,
    fileSize: 768000,
    mimeType: 'audio/webm',
    uploadedAt: '2024-03-02T14:30:00Z',
  },
];

export const attemptMediaApi = {
  // POST /api/attempt-media - Upload media (Learner)
  create: async (payload: CreateAttemptMediaPayload): Promise<AttemptMedia> => {
    await delay(500);
    console.log('[Mock AttemptMedia] Create media:', payload);
    
    const newMedia: AttemptMedia = {
      id: 'media-' + Date.now(),
      attemptId: payload.attemptId,
      mediaType: payload.mediaType,
      storageUrl: payload.storageUrl,
      fileName: payload.fileName,
      duration: payload.duration,
      fileSize: payload.fileSize,
      mimeType: payload.mimeType,
      uploadedAt: new Date().toISOString(),
    };
    
    attemptMediaList.push(newMedia);
    return newMedia;
  },

  // GET /api/attempt-media/:id - Get media by ID
  getById: async (id: string): Promise<AttemptMedia> => {
    await delay(300);
    console.log('[Mock AttemptMedia] Get media by ID:', id);
    
    const media = attemptMediaList.find(m => m.id === id);
    if (!media) {
      throw new Error('Media not found');
    }
    return media;
  },

  // GET /api/attempt-media/attempt/:attemptId - Get attempt media
  getByAttemptId: async (attemptId: string): Promise<AttemptMedia[]> => {
    await delay(300);
    console.log('[Mock AttemptMedia] Get media for attempt:', attemptId);
    
    return attemptMediaList.filter(m => m.attemptId === attemptId);
  },

  // DELETE /api/attempt-media/:id - Delete media (Learner/Admin)
  delete: async (id: string): Promise<void> => {
    await delay(400);
    console.log('[Mock AttemptMedia] Delete media:', id);
    attemptMediaList = attemptMediaList.filter(m => m.id !== id);
  },
};


