import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { WaifuAPI } from "@/lib/waifu-api";
import type { Waifu, InsertWaifu, News, QuizResult, InsertQuizResult } from "@shared/schema";
import type { FilterOptions } from "@/types/waifu";

export function useWaifus(filters?: FilterOptions) {
  const queryParams = new URLSearchParams();
  if (filters?.search) queryParams.append('search', filters.search);
  if (filters?.personality) queryParams.append('personality', filters.personality);
  if (filters?.series) queryParams.append('series', filters.series);

  return useQuery<Waifu[]>({
    queryKey: ['/api/waifus', queryParams.toString()],
    queryFn: async () => {
      const response = await fetch(`/api/waifus?${queryParams}`);
      if (!response.ok) throw new Error('Failed to fetch waifus');
      return response.json();
    }
  });
}

export function useWaifu(id?: string) {
  return useQuery<Waifu>({
    queryKey: ['/api/waifus', id],
    queryFn: async () => {
      if (!id) throw new Error('Waifu ID is required');
      const response = await fetch(`/api/waifus/${id}`);
      if (!response.ok) throw new Error('Failed to fetch waifu');
      return response.json();
    },
    enabled: !!id
  });
}

export function useRandomWaifuPic() {
  return useQuery({
    queryKey: ['/api/waifu-pics/random'],
    queryFn: () => WaifuAPI.getRandomWaifu(),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    staleTime: 0
  });
}

export function useGenerateRandomWaifu() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/waifus/random/generate');
      if (!response.ok) throw new Error('Failed to generate random waifu');
      return response.json();
    },
    onSuccess: () => {
      // Invalidate random waifu queries to trigger refetch
      queryClient.invalidateQueries({ queryKey: ['/api/waifus/random'] });
    }
  });
}

export function useSubmitWaifu() {
  const queryClient = useQueryClient();

  return useMutation<Waifu, Error, InsertWaifu>({
    mutationFn: async (waifuData) => {
      const response = await apiRequest("POST", "/api/waifus", waifuData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/waifus'] });
    }
  });
}

export function useNews(filters?: { category?: string; featured?: boolean }) {
  const queryParams = new URLSearchParams();
  if (filters?.category) queryParams.append('category', filters.category);
  if (filters?.featured) queryParams.append('featured', 'true');

  return useQuery<News[]>({
    queryKey: ['/api/news', queryParams.toString()],
    queryFn: async () => {
      const response = await fetch(`/api/news?${queryParams}`);
      if (!response.ok) throw new Error('Failed to fetch news');
      return response.json();
    }
  });
}

export function useNewsItem(id?: string) {
  return useQuery<News>({
    queryKey: ['/api/news', id],
    queryFn: async () => {
      if (!id) throw new Error('News ID is required');
      const response = await fetch(`/api/news/${id}`);
      if (!response.ok) throw new Error('Failed to fetch news item');
      return response.json();
    },
    enabled: !!id
  });
}

export function useSubmitQuizResult() {
  return useMutation<QuizResult, Error, InsertQuizResult>({
    mutationFn: async (quizResult) => {
      const response = await apiRequest("POST", "/api/quiz/results", quizResult);
      return response.json();
    }
  });
}

export function useAddFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, waifuId }: { userId: string; waifuId: string }) => {
      const response = await apiRequest("POST", "/api/favorites", { userId, waifuId });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites'] });
    }
  });
}

export function useRemoveFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, waifuId }: { userId: string; waifuId: string }) => {
      const response = await apiRequest("DELETE", "/api/favorites", { userId, waifuId });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites'] });
    }
  });
}
