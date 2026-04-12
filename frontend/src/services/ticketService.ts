import api from './api';

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  project_id: number;
  assignee_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  content: string;
  ticket_id: number;
  author_id: number;
  author_name: string;
  created_at: string;
}

export const ticketService = {
  getTickets: async (projectId: number): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>(`/tickets?project_id=${projectId}`);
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

  updateTicket: async (id: number, data: Partial<Ticket>): Promise<Ticket> => {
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
  }
};
