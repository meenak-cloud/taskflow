import api from './api';
import type { DashboardStats, ActivityLog, ReportData } from '../types';

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const res = await api.get('/dashboard/stats');
    return res.data;
  },

  getRecentActivity: async (limit = 10): Promise<ActivityLog[]> => {
    const res = await api.get('/activity', { params: { limit } });
    return res.data;
  },

  getReports: async (): Promise<ReportData> => {
    const res = await api.get('/reports');
    return res.data;
  },
};
