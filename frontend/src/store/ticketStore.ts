import { create } from 'zustand';
import type { Ticket, Priority, Status } from '../types';

interface TicketFilters {
  search: string;
  status: Status | '';
  priority: Priority | '';
  assignee_id: number | '';
  project_id: number | '';
}

interface TicketStore {
  selectedTicket: Ticket | null;
  filters: TicketFilters;
  viewMode: 'list' | 'board';
  setSelectedTicket: (ticket: Ticket | null) => void;
  setFilters: (filters: Partial<TicketFilters>) => void;
  resetFilters: () => void;
  setViewMode: (mode: 'list' | 'board') => void;
}

const defaultFilters: TicketFilters = {
  search: '',
  status: '',
  priority: '',
  assignee_id: '',
  project_id: '',
};

export const useTicketStore = create<TicketStore>((set) => ({
  selectedTicket: null,
  filters: defaultFilters,
  viewMode: 'list',

  setSelectedTicket: (ticket) => set({ selectedTicket: ticket }),

  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),

  resetFilters: () => set({ filters: defaultFilters }),

  setViewMode: (mode) => set({ viewMode: mode }),
}));
