import { useQuery } from '@tanstack/react-query';
import { searchService } from '../services/searchService';
import { useDebounce } from './useDebounce';
import { QUERY_KEYS, DEBOUNCE_MS } from '../utils/constants';

export function useSearch(query: string) {
  const debouncedQuery = useDebounce(query, DEBOUNCE_MS);

  return useQuery({
    queryKey: QUERY_KEYS.SEARCH(debouncedQuery),
    queryFn: () => searchService.search(debouncedQuery),
    enabled: debouncedQuery.trim().length >= 2,
  });
}
