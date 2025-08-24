import axios from 'axios';
import { API_URL } from '../stores/auth';
import type { CreateLinkDto, LinkEntry } from '../types/link';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export interface CreateLinkRequest extends CreateLinkDto {}

export interface CreateLinkResponse extends LinkEntry {}

export const linkService = {
  // Create a new shortened link
  createLink: async (data: CreateLinkRequest): Promise<CreateLinkResponse> => {
    try {
      const response = await apiClient.post<CreateLinkResponse>('/links', data);
      return response.data;
    } catch (error) {
      console.error('Failed to create link:', error);
      throw error;
    }
  },

  // Get user's links
  getUserLinks: async (params?: {
    max?: number;
    offset?: number;
    sort?: string;
    order?: 'ASC' | 'DESC';
  }): Promise<LinkEntry[]> => {
    try {
      const response = await apiClient.get<LinkEntry[]>('/links', { params });
      return response.data;
    } catch (error) {
      console.error('Failed to fetch user links:', error);
      throw error;
    }
  },

  // Get a specific link by ID
  getLinkById: async (id: number): Promise<LinkEntry> => {
    try {
      const response = await apiClient.get<LinkEntry>(`/links/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch link ${id}:`, error);
      throw error;
    }
  },

  // Update a link
  updateLink: async (id: number, data: Partial<CreateLinkRequest>): Promise<LinkEntry> => {
    try {
      const response = await apiClient.put<LinkEntry>(`/links/${id}`, data);
      return response.data;
    } catch (error) {
      console.error(`Failed to update link ${id}:`, error);
      throw error;
    }
  },

  // Delete a link
  deleteLink: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/links/${id}`);
    } catch (error) {
      console.error(`Failed to delete link ${id}:`, error);
      throw error;
    }
  },
};