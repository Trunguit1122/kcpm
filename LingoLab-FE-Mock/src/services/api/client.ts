/**
 * Mock API Client
 * This replaces the real axios client with a mock implementation
 * All API calls will be intercepted and return mock data
 */

// Mock delay helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock response wrapper
interface MockResponse<T> {
  data: T;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  config: Record<string, unknown>;
}

const createMockResponse = <T>(data: T): MockResponse<T> => ({
  data,
  status: 200,
  statusText: 'OK',
  headers: {},
  config: {},
});

// Create a mock axios-like client
export const apiClient = {
  defaults: {
    baseURL: 'http://mock-api',
    headers: {
      common: {},
    },
  },
  
  interceptors: {
    request: {
      use: () => 0,
      eject: () => {},
    },
    response: {
      use: () => 0,
      eject: () => {},
    },
  },

  // These methods will be overridden by individual API modules
  // They serve as fallbacks that return empty data
  get: async <T = unknown>(url: string, _config?: unknown): Promise<MockResponse<T>> => {
    await delay(300);
    console.log('[Mock API] GET:', url);
    return createMockResponse({} as T);
  },

  post: async <T = unknown>(url: string, _data?: unknown, _config?: unknown): Promise<MockResponse<T>> => {
    await delay(300);
    console.log('[Mock API] POST:', url);
    return createMockResponse({} as T);
  },

  put: async <T = unknown>(url: string, _data?: unknown, _config?: unknown): Promise<MockResponse<T>> => {
    await delay(300);
    console.log('[Mock API] PUT:', url);
    return createMockResponse({} as T);
  },

  patch: async <T = unknown>(url: string, _data?: unknown, _config?: unknown): Promise<MockResponse<T>> => {
    await delay(300);
    console.log('[Mock API] PATCH:', url);
    return createMockResponse({} as T);
  },

  delete: async <T = unknown>(url: string, _config?: unknown): Promise<MockResponse<T>> => {
    await delay(300);
    console.log('[Mock API] DELETE:', url);
    return createMockResponse({} as T);
  },
};

export default apiClient;
