import axios from 'axios';
import { API_ENDPOINTS } from './endpoints';

// Types for authentication
export interface AuthResponse {
  token: string;
  username: string;
  playerId: number;
}

export interface RegisterResponse {
  id: number;
}

export interface ValidateResponse {
  valid: boolean;
  username: string;
  playerId: number;
}

export interface LogoutResponse {
  success: boolean;
  message: string | null;
}

// Create auth API client
const authApiClient = axios.create({
  baseURL: API_ENDPOINTS.AUTH_SERVICE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authApi = {
  /**
   * Register a new user
   */
  register: async (username: string, password: string): Promise<RegisterResponse> => {
    try {
      const response = await authApiClient.post('/auth/register', {
        username,
        password,
      });
      return response.data;
    } catch (error) {
      console.error('Error during registration:', error);
      throw error;
    }
  },

  /**
   * Login a user
   */
  login: async (username: string, password: string): Promise<AuthResponse> => {
    try {
      const response = await authApiClient.post('/auth/login', {
        username,
        password,
      });
      
      // Store token in localStorage
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('username', response.data.username);
        localStorage.setItem('playerId', String(response.data.playerId));
      }
      
      return response.data;
    } catch (error) {
      console.error('Error during login:', error);
      throw error;
    }
  },

  /**
   * Validate the current token
   */
  validateToken: async (): Promise<ValidateResponse> => {
    try {
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await authApiClient.post('/auth/validate', {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      return response.data;
    } catch (error) {
      console.error('Error validating token:', error);
      throw error;
    }
  },

  /**
   * Logout a user
   */
  logout: async (): Promise<LogoutResponse> => {
    try {
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await authApiClient.post('/auth/logout', {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      // Clear local storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('username');
      localStorage.removeItem('playerId');
      
      return response.data;
    } catch (error) {
      console.error('Error during logout:', error);
      throw error;
    }
  },

  /**
   * Check if user is logged in
   */
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('authToken');
  },

  /**
   * Get current username
   */
  getUsername: (): string | null => {
    return localStorage.getItem('username');
  },

  /**
   * Get current player ID
   */
  getPlayerId: (): string | null => {
    return localStorage.getItem('playerId');
  },
};