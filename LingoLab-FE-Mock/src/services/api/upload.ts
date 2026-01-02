// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface UploadResponse {
  success: boolean;
  message: string;
  url: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
}

export const uploadApi = {
  // POST /api/upload/avatar - Upload avatar
  uploadAvatar: async (file: File): Promise<UploadResponse> => {
    await delay(800);
    console.log('[Mock Upload] Upload avatar:', file.name);
    
    // Create a mock URL for the uploaded file
    const mockUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`;
    
    return {
      success: true,
      message: 'Avatar uploaded successfully',
      url: mockUrl,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
    };
  },

  // POST /api/upload/recording/:attemptId - Upload audio recording (Learner)
  uploadRecording: async (attemptId: string, file: File): Promise<UploadResponse> => {
    await delay(1000);
    console.log('[Mock Upload] Upload recording for attempt:', attemptId, file.name);
    
    return {
      success: true,
      message: 'Recording uploaded successfully',
      url: `/mock/recordings/${attemptId}/${file.name}`,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type || 'audio/webm',
    };
  },

  // Legacy method - use uploadRecording instead
  uploadAudio: async (file: File, attemptId?: string): Promise<UploadResponse> => {
    if (attemptId) {
      return uploadApi.uploadRecording(attemptId, file);
    }
    
    await delay(800);
    console.log('[Mock Upload] Upload audio:', file.name);
    
    return {
      success: true,
      message: 'Audio uploaded successfully',
      url: `/mock/audio/${file.name}`,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type || 'audio/webm',
    };
  },

  // POST /api/upload/video - Upload video (Learner)
  uploadVideo: async (file: File): Promise<UploadResponse> => {
    await delay(1500);
    console.log('[Mock Upload] Upload video:', file.name);
    
    return {
      success: true,
      message: 'Video uploaded successfully',
      url: `/mock/videos/${file.name}`,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type || 'video/webm',
    };
  },

  // POST /api/upload/document - Upload document
  uploadDocument: async (file: File): Promise<UploadResponse> => {
    await delay(600);
    console.log('[Mock Upload] Upload document:', file.name);
    
    return {
      success: true,
      message: 'Document uploaded successfully',
      url: `/mock/documents/${file.name}`,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type || 'application/pdf',
    };
  },

  // Generic file upload
  uploadFile: async (file: File, type: string = 'file'): Promise<UploadResponse> => {
    await delay(500);
    console.log('[Mock Upload] Upload file:', file.name, 'type:', type);
    
    return {
      success: true,
      message: 'File uploaded successfully',
      url: `/mock/${type}s/${file.name}`,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
    };
  },
};


