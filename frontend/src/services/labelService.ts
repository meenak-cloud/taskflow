import api from './api';
import type { Label } from '../types';

export const labelService = {
  getByProject: async (projectId: number): Promise<Label[]> => {
    const res = await api.get(`/projects/${projectId}/labels`);
    return res.data;
  },

  create: async (projectId: number, data: { name: string; color: string }): Promise<Label> => {
    const res = await api.post(`/projects/${projectId}/labels`, data);
    return res.data;
  },

  update: async (id: number, data: { name: string; color: string }): Promise<Label> => {
    const res = await api.put(`/labels/${id}`, data);
    return res.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/labels/${id}`);
  },
};
