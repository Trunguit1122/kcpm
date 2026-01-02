import type { 
  User, 
  LoginCredentials, 
  RegisterCredentials,
  SignUpResponse,
} from "@/types";
import { mockUsers } from "@/data/mockData";

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

// Store current mock user (simulating session)
let currentMockUser: User | null = null;

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await delay(500); // Simulate network delay
    console.log('[Mock Auth] Login attempt:', credentials.email);
    
    // Find user by email
    const user = mockUsers.find(u => u.email === credentials.email);
    
    if (!user) {
      // Default: return teacher if no match
      const defaultUser = mockUsers.find(u => u.role === 'teacher') || mockUsers[0];
      currentMockUser = defaultUser;
      return {
        user: defaultUser,
        token: 'mock-token-' + Date.now(),
        refreshToken: 'mock-refresh-' + Date.now(),
      };
    }
    
    currentMockUser = user;
    return {
      user,
      token: 'mock-token-' + Date.now(),
      refreshToken: 'mock-refresh-' + Date.now(),
    };
  },

  register: async (credentials: RegisterCredentials): Promise<SignUpResponse> => {
    await delay(500);
    console.log('[Mock Auth] Register:', credentials.email);
    
    return {
      success: true,
      message: 'Registration successful! Please check your email to verify your account.',
    };
  },

  logout: async (): Promise<void> => {
    await delay(200);
    console.log('[Mock Auth] Logout');
    currentMockUser = null;
  },

  getCurrentUser: async (): Promise<User> => {
    await delay(300);
    console.log('[Mock Auth] Get current user');
    
    if (currentMockUser) {
      return currentMockUser;
    }
    
    // Return default teacher
    return mockUsers[0];
  },

  refreshToken: async (_refreshToken: string): Promise<{ token: string; refreshToken: string }> => {
    await delay(300);
    console.log('[Mock Auth] Refresh token');
    
    return {
      token: 'mock-token-refreshed-' + Date.now(),
      refreshToken: 'mock-refresh-' + Date.now(),
    };
  },

  forgotPassword: async (email: string): Promise<void> => {
    await delay(500);
    console.log('[Mock Auth] Forgot password for:', email);
  },

  resetPassword: async (_token: string, _newPassword: string): Promise<void> => {
    await delay(500);
    console.log('[Mock Auth] Reset password');
  },

  changePassword: async (_currentPassword: string, _newPassword: string): Promise<void> => {
    await delay(500);
    console.log('[Mock Auth] Change password');
  },

  verifyEmail: async (_token: string): Promise<void> => {
    await delay(500);
    console.log('[Mock Auth] Verify email');
  },

  resendVerification: async (email: string): Promise<void> => {
    await delay(500);
    console.log('[Mock Auth] Resend verification to:', email);
  },
};
