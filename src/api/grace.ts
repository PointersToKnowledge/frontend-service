import { graceApiClient } from './client';
import { GRACE_ENDPOINTS } from './endpoints';
import { Grace, GraceFormData, UpdateGraceFormData } from '../types';
import { authApi } from './auth';

export const graceApi = {
  /**
   * Get all graces for the authenticated player
   */
  getAllGraces: async (): Promise<Grace[]> => {
    try {
      const player = authApi.getUsername();
      if (!player) {
        throw new Error('User not authenticated');
      }
      
      const response = await graceApiClient.get(`${GRACE_ENDPOINTS.GRACES}`);
      
      // Transform response to ensure IDs are included
      if (Array.isArray(response.data)) {
        return response.data.map((grace, index) => {
          // If the grace is missing an ID property, add a warning
          if (typeof grace.id === 'undefined' || grace.id === null) {
            console.warn(`Grace at index ${index} is missing ID property:`, grace);
          }
          return grace;
        });
      }
      
      return response.data;
    } catch (error) {
      console.error('Error fetching graces:', error);
      throw error;
    }
  },

  /**
   * Get a specific grace by ID
   */
  getGraceById: async (id: number | string): Promise<Grace> => {
    try {
      const response = await graceApiClient.get(GRACE_ENDPOINTS.GRACE_BY_ID(id));
      
      // If the API doesn't return the ID, add it from the request
      if (typeof response.data.id === 'undefined' || response.data.id === null) {
        console.log(`Adding missing ID ${id} to grace response`);
        return {
          ...response.data,
          id: id // Add the ID from the URL parameter
        };
      }
      
      return response.data;
    } catch (error) {
      console.error(`Error fetching grace with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Create a new grace
   */
  createGrace: async (graceData: GraceFormData): Promise<Grace> => {
    try {
      const player = authApi.getUsername();
      if (!player) {
        throw new Error('User not authenticated');
      }
      
      const response = await graceApiClient.post(GRACE_ENDPOINTS.GRACES, {
        ...graceData
      });
      // Ensure the response includes the ID provided by the backend
      return response.data;
    } catch (error) {
      console.error('Error creating grace:', error);
      throw error;
    }
  },

  /**
   * Update an existing grace
   */
  updateGrace: async (id: number | string, graceData: UpdateGraceFormData): Promise<Grace> => {
    try {
      console.log('Auth token exists:', !!localStorage.getItem('authToken'));
      console.log('Update Grace - Data being sent:', JSON.stringify(graceData));
      const response = await graceApiClient.patch(GRACE_ENDPOINTS.GRACE_BY_ID(id), graceData);
      
      // If the API doesn't return the ID, add it from the request
      if (typeof response.data.id === 'undefined' || response.data.id === null) {
        return {
          ...response.data,
          id: id // Add the ID from the URL parameter
        };
      }
      
      return response.data;
    } catch (error) {
      console.error(`Error updating grace with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Delete a grace
   */
  deleteGrace: async (id: number | string): Promise<boolean> => {
    try {
      await graceApiClient.delete(GRACE_ENDPOINTS.GRACE_BY_ID(id));
      return true;
    } catch (error) {
      console.error(`Error deleting grace with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Get all available tags
   */
  getAllTags: async (): Promise<string[]> => {
    try {
      const response = await graceApiClient.get(GRACE_ENDPOINTS.TAGS);
      return response.data.tags;
    } catch (error) {
      console.error('Error fetching tags:', error);
      throw error;
    }
  },

  /**
   * Remove a tag from a grace
   */
  removeTag: async (id: number | string, tag: string): Promise<boolean> => {
    try {
      await graceApiClient.delete(GRACE_ENDPOINTS.REMOVE_TAG(id, tag));
      return true;
    } catch (error) {
      console.error(`Error removing tag from grace with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Search for graces
   */
  searchGraces: async (searchTerm: string, tags: string[] = []): Promise<Grace[]> => {
    try {
      const player = authApi.getUsername();
      if (!player) {
        throw new Error('User not authenticated');
      }
      
      const tagsQuery = tags.map(tag => `&tags=${tag}`).join('');
      const response = await graceApiClient.get(
        `${GRACE_ENDPOINTS.GRACES}?search=${searchTerm}${tagsQuery}`
      );
      
      // Transform response to ensure IDs are included
      if (Array.isArray(response.data)) {
        return response.data;
      }
      
      return response.data.data || [];
    } catch (error) {
      console.error('Error searching graces:', error);
      throw error;
    }
  }
};