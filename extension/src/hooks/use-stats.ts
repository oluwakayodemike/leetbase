import { useEffect, useState } from "react";

import { DEFAULT_STATS, type StatsStorage } from "~types/storage";
import { LeetCodeAPIService } from "~services/leetcode-api.service";

export function useStats() {
  const [stats, setStats] = useState<StatsStorage>(DEFAULT_STATS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLiveStats = async () => {
      try {
        setIsLoading(true);
        const liveStats = await LeetCodeAPIService.getUserStats();
        
        if (liveStats) {
          setStats({
            easy: liveStats.easy,
            medium: liveStats.medium,
            hard: liveStats.hard,
            solved: liveStats.solved,
          });
        }
      } catch (error) {
        console.error("Failed to fetch live stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLiveStats();
  }, []);

  return {
    stats,
    isLoading,
  };
}
