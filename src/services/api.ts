import { User, ApiResponse } from '../types/user';

const API_BASE_URL = 'http://localhost:3000';

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

export const usersApi = {
  async getUsers(searchTerm?: string): Promise<User[]> {
    try {
      const url = searchTerm 
        ? `${API_BASE_URL}?term=${encodeURIComponent(searchTerm)}`
        : API_BASE_URL;

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new ApiError(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<User[]> = await response.json();
      
      if (!result.success) {
        throw new ApiError(result.message || 'Failed to fetch users');
      }

      return result.data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Network error occurred');
    }
  }
};