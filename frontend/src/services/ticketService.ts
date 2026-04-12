import api from './api';
import type { Ticket, Comment } from '../types';

export type { Ticket, Comment };

export const ticketService = {
  // Legacy methods (used by existing pages)
  getTickets: async (projectId: number): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>(`/tickets`, { params: { project_id: projectId } });
    return response.data;
  },

  getTicket: async (id: number): Promise<Ticket> => {
    const response = await api.get<Ticket>(`/tickets/${id}`);
    return response.data;
  },

  createTicket: async (data: Partial<Ticket>): Promise<Ticket> => {
    const response = await api.post<Ticket>('/tickets', data);
    return response.data;
  },

  updateTicket: async (_id: number, data: Partial<Ticket>): Promise<Ticket> => {
    const response = await api.put<Ticket>(`/tickets`, data);
    return response.data;
  },

  deleteTicket: async (id: number): Promise<void> => {
    await api.delete(`/tickets/${id}`);
  },

  getComments: async (ticketId: number): Promise<Comment[]> => {
    const response = await api.get<Comment[]>(`/tickets/${ticketId}/comments`);
    return response.data;
  },

  addComment: async (ticketId: number, content: string): Promise<Comment> => {
    const response = await api.post<Comment>(`/tickets/${ticketId}/comments`, { content });
    return response.data;
  },

  // Normalized methods used by newer components / hooks
  getAll: async (filters?: Record<string, string | number>): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>('/tickets', { params: filters });
    return response.data;
  },

  getById: async (id: number): Promise<Ticket> => {
    const response = await api.get<Ticket>(`/tickets/${id}`);
    return response.data;
  },

  create: async (data: Partial<Ticket>): Promise<Ticket> => {
    const response = await api.post<Ticket>('/tickets', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Ticket>): Promise<Ticket> => {
    const response = await api.put<Ticket>(`/tickets/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/tickets/${id}`);
  },
};
