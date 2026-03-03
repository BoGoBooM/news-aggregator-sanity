import { useQuery } from '@tanstack/react-query';
import type { Article } from '../types/news.types';
import { fetchNews } from './newsApi';

export function useNews() {
  return useQuery<Article[], Error>({
    queryKey: ['news'],
    queryFn: fetchNews
  })
}
