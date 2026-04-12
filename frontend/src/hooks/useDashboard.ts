import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../services/dashboardService';
import { QUERY_KEYS } from '../utils/constants';

export function useDashboardStats() {
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD, 'stats'],
    queryFn: dashboardService.getStats,
  });
}

export function useRecentActivity(limit = 10) {
  return useQuery({
    queryKey: [QUERY_KEYS.ACTIVITY, { limit }],
    queryFn: () => dashboardService.getRecentActivity(limit),
  });
}

export function useReports() {
  return useQuery({
    queryKey: [QUERY_KEYS.REPORTS],
    queryFn: dashboardService.getReports,
  });
}
