import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type RecommendationInput } from "@shared/routes";

// GET /api/bikes
export function useBikes() {
  return useQuery({
    queryKey: [api.bikes.list.path],
    queryFn: async () => {
      const res = await fetch(api.bikes.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch bikes");
      return api.bikes.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/bikes/:id
export function useBike(id: number) {
  return useQuery({
    queryKey: [api.bikes.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.bikes.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch bike details");
      return api.bikes.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// POST /api/recommendations
export function useRecommendBikes() {
  return useMutation({
    mutationFn: async (data: RecommendationInput) => {
      const res = await fetch(api.bikes.recommend.path, {
        method: api.bikes.recommend.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to get recommendations");
      return api.bikes.recommend.responses[200].parse(await res.json());
    },
  });
}
