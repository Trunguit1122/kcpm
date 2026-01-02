/**
 * Mock Auth Store for Frontend Testing
 * This version works with mock data without real API
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  User,
  UserRole,
  LoginCredentials,
  RegisterCredentials,
} from "@/types";
import { STORAGE_KEYS, Messages } from "@/constants";
import { authApi } from "@/services/api";

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isHydrated: boolean;
  isValidatingToken: boolean;
  error: string | null;
}

interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  setLoading: (isLoading: boolean) => void;
  clearError: () => void;
  hasRole: (role: UserRole | UserRole[]) => boolean;
  fetchCurrentUser: () => Promise<void>;
  clearAuthState: () => void;
  setHydrated: () => void;
  // Mock-specific: Quick login as specific role
  mockLoginAsTeacher: () => void;
  mockLoginAsStudent: () => void;
}

type AuthStore = AuthState & AuthActions;

// Mock users for quick login
import { mockUsers } from "@/data/mockData";

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      isHydrated: true, // Start as true in mock mode
      isValidatingToken: false, // Start as false in mock mode
      error: null,

      // Actions
      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authApi.login(credentials);
          set({
            user: response.user,
            token: response.token,
            refreshToken: response.refreshToken || null,
            isAuthenticated: true,
            isLoading: false,
            isValidatingToken: false,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : Messages.MSG_225,
            isLoading: false,
          });
          throw error;
        }
      },

      register: async (credentials: RegisterCredentials) => {
        set({ isLoading: true, error: null });
        try {
          await authApi.register(credentials);
          set({ isLoading: false });
        } catch (error) {
          set({
            error:
              error instanceof Error ? error.message : Messages.MSG_226,
            isLoading: false,
          });
          throw error;
        }
      },

      logout: async () => {
        try {
          await authApi.logout();
        } catch {
          // Ignore logout API errors
        }
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        sessionStorage.clear();
        
        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
          error: null,
        });
      },

      setUser: (user: User) => {
        set({ user });
      },

      setLoading: (isLoading: boolean) => {
        set({ isLoading });
      },

      clearError: () => {
        set({ error: null });
      },

      hasRole: (role: UserRole | UserRole[]) => {
        const { user } = get();
        if (!user) return false;
        if (Array.isArray(role)) {
          return role.includes(user.role);
        }
        return user.role === role;
      },

      fetchCurrentUser: async () => {
        const { token } = get();
        if (!token) {
          set({ isValidatingToken: false });
          return;
        }

        set({ isValidatingToken: true });
        try {
          const user = await authApi.getCurrentUser();
          set({ user, isValidatingToken: false });
        } catch {
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
            isValidatingToken: false,
          });
        }
      },

      clearAuthState: () => {
        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
          isLoading: false,
          isValidatingToken: false,
          error: null,
        });
      },

      setHydrated: () => {
        set({ isHydrated: true });
      },

      // Mock-specific: Quick login without password
      mockLoginAsTeacher: () => {
        const teacher = mockUsers.find(u => u.role === 'teacher');
        if (teacher) {
          set({
            user: teacher,
            token: 'mock_teacher_token',
            refreshToken: 'mock_teacher_refresh',
            isAuthenticated: true,
            isLoading: false,
            isValidatingToken: false,
            error: null,
          });
        }
      },

      mockLoginAsStudent: () => {
        const student = mockUsers.find(u => u.role === 'learner');
        if (student) {
          set({
            user: student,
            token: 'mock_student_token',
            refreshToken: 'mock_student_refresh',
            isAuthenticated: true,
            isLoading: false,
            isValidatingToken: false,
            error: null,
          });
        }
      },
    }),
    {
      name: STORAGE_KEYS.TOKEN,
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
        // In mock mode, don't validate token
        if (state) {
          setTimeout(() => {
            useAuthStore.setState({ isValidatingToken: false });
          }, 0);
        }
      },
    }
  )
);
