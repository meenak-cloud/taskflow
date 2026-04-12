import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ticketService } from '../services/ticketService';
import type { Ticket } from '../types';
import { QUERY_KEYS } from '../utils/constants';

export function useTickets(filters?: Record<string, string | number>) {
  return useQuery({
    queryKey: [QUERY_KEYS.TICKETS, filters],
    queryFn: () => ticketService.getAll(filters),
  });
}

export function useTicket(id: number) {
  return useQuery({
    queryKey: QUERY_KEYS.TICKET(id),
    queryFn: () => ticketService.getById(id),
    enabled: !!id,
  });
}

export function useCreateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Ticket>) => ticketService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TICKETS] });
    },
  });
}

export function useUpdateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Ticket> }) =>
      ticketService.update(id, data),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TICKETS] });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TICKET(variables.id) });
    },
  });
}

export function useDeleteTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => ticketService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TICKETS] });
    },
  });
}

export function useTicketsByProject(projectId: number) {
  return useQuery({
    queryKey: [QUERY_KEYS.TICKETS, { project_id: projectId }],
    queryFn: () => ticketService.getAll({ project_id: projectId }),
    enabled: !!projectId,
  });
}
