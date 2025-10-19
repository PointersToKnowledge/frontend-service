import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { API_ENDPOINTS } from './endpoints';

// Create a base axios instance with common config
const createApiClient = (baseURL: string, config: AxiosRequestConfig = {}): AxiosInstance => {
  return axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
    ...config,
  });
};

export const graceApiClient = createApiClient(API_ENDPOINTS.GRACE_SERVICE);
export const graphApiClient = createApiClient(API_ENDPOINTS.GRAPH_SERVICE);

// Add request interceptor for all clients (optional)
const addRequestInterceptor = (client: AxiosInstance): void => {
  client.interceptors.request.use(
    (config) => {
      // Add auth token here if needed
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
};

// Add response interceptor for all clients (optional)
const addResponseInterceptor = (client: AxiosInstance): void => {
  client.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      // You can handle global error responses here
      if (error.response) {
        // Server responded with a status code outside of 2xx range
        console.error('API Error:', error.response.status, error.response.data);
      } else if (error.request) {
        // Request was made but no response was received
        console.error('No response received:', error.request);
      } else {
        // Error setting up the request
        console.error('Error setting up request:', error.message);
      }
      return Promise.reject(error);
    }
  );
};

// Apply interceptors to clients
[graceApiClient, graphApiClient].forEach(client => {
  addRequestInterceptor(client);
  addResponseInterceptor(client);
});