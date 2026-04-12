import api from './api';
import type { Comment } from '../types';

export const commentService = {
  getByTicket: async (ticketId: number): Promise<Comment[]> => {
    const res = await api.get(`/tickets/${ticketId}/comments`);
    return res.data;
  },

  create: async (ticketId: number, content: string): Promise<Comment> => {
    const res = await api.post(`/tickets/${ticketId}/comments`, { content });
    return res.data;
  },

  update: async (ticketId: number, commentId: number, content: string): Promise<Comment> => {
    const res = await api.put(`/tickets/${ticketId}/comments/${commentId}`, { content });
    return res.data;
  },

  delete: async (ticketId: number, commentId: number): Promise<void> => {
    await api.delete(`/tickets/${ticketId}/comments/${commentId}`);
  },
};
