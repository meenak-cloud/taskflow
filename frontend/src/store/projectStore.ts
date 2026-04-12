import { create } from 'zustand';
import type { Project } from '../types';

interface ProjectFilters {
  search: string;
  ownedOnly: boolean;
}

interface ProjectStore {
  selectedProject: Project | null;
  filters: ProjectFilters;
  setSelectedProject: (project: Project | null) => void;
  setFilters: (filters: Partial<ProjectFilters>) => void;
  resetFilters: () => void;
}

const defaultFilters: ProjectFilters = {
  search: '',
  ownedOnly: false,
};

export const useProjectStore = create<ProjectStore>((set) => ({
  selectedProject: null,
  filters: defaultFilters,

  setSelectedProject: (project) => set({ selectedProject: project }),

  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),

  resetFilters: () => set({ filters: defaultFilters }),
}));
