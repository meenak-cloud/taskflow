import api from './api';
import type { SearchResult } from '../types';

export const searchService = {
  search: async (query: string): Promise<SearchResult> => {
    const res = await api.get('/search', { params: { q: query } });
    return res.data;
  },
};
