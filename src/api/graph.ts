import { graphApiClient } from './client';
import { GRAPH_ENDPOINTS } from './endpoints';
import { Node, Edge, NodesResponse, EdgesResponse } from '../types';
import { authApi } from './auth';

export const graphApi = {
  /**
   * Get all nodes for the authenticated user
   */
  getNodes: async (): Promise<Node[]> => {
    try {
      const player = authApi.getUsername();
      if (!player) {
        throw new Error('User not authenticated');
      }
      
      const response = await graphApiClient.get<NodesResponse>(
        `${GRAPH_ENDPOINTS.NODES}?player=${player}`
      );
      return response.data.nodes;
    } catch (error) {
      console.error('Error fetching nodes:', error);
      throw error;
    }
  },

  /**
   * Get all connections for a node
   */
  getConnections: async (id: number | string): Promise<Edge[]> => {
    try {
      const response = await graphApiClient.get<EdgesResponse>(
        GRAPH_ENDPOINTS.CONNECTIONS(id)
      );
      return response.data.edges;
    } catch (error) {
      console.error(`Error fetching connections for node ${id}:`, error);
      throw error;
    }
  },

  /**
   * Create a connection between two nodes
   */
  createConnection: async (fromId: number | string, toId: number | string): Promise<boolean> => {
    try {
      await graphApiClient.post(
        GRAPH_ENDPOINTS.CONNECTION(fromId, toId)
      );
      return true;
    } catch (error) {
      console.error(`Error creating connection from ${fromId} to ${toId}:`, error);
      throw error;
    }
  },

  /**
   * Delete a connection between two nodes
   */
  deleteConnection: async (fromId: number | string, toId: number | string): Promise<boolean> => {
    try {
      await graphApiClient.delete(
        GRAPH_ENDPOINTS.CONNECTION(fromId, toId)
      );
      return true;
    } catch (error) {
      console.error(`Error deleting connection from ${fromId} to ${toId}:`, error);
      throw error;
    }
  }
};