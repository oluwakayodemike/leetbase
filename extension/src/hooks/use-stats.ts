import { useQuery } from "@tanstack/react-query";

import { DEFAULT_STATS, type StatsStorage } from "~types/storage";
import { LeetCodeAPIService } from "~services/leetcode-api.service";

export function useStats() {
  const { data: stats = DEFAULT_STATS, isLoading } = useQuery({
    queryKey: ["leetcode-stats"],
    queryFn: async () => {
      const data = await LeetCodeAPIService.getUserStats();
      if (!data) return DEFAULT_STATS;
      
      return {
        easy: data.easy,
        medium: data.medium,
        hard: data.hard,
        solved: data.solved,
      };
    },
  });

  return {
    stats,
    isLoading,
  };
}
