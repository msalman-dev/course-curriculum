'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export function useLevels() {
  return useQuery({
    queryKey: ['levels'],
    queryFn: async () => (await api.getLevels()).data ?? [],
  });
}

export function useLevel(id: string) {
  return useQuery({
    queryKey: ['levels', id],
    queryFn: async () => {
      const { data } = await api.getLevelById(id);
      if (!data) throw new Error('Level not found');
      return data;
    },
    enabled: !!id,
  });
}
