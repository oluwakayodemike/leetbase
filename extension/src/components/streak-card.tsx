import React from "react";
import { Flame } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { Card } from "./card";
import { Skeleton } from "./skleton";
import { LeetCodeAPIService } from "~services/leetcode-api-service";

export const StreakCard: React.FC = () => {
  const { data: streak = 0, isLoading } = useQuery({
    queryKey: ["leetcode-streak"],
    queryFn: async () => {
      const data = await LeetCodeAPIService.getUserStreak();
      return data?.currentStreak ?? 0;
    },
  });

  if (isLoading) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-3">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-1.5 mb-1">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-3 w-12" />
          </div>
          <Skeleton className="h-7 w-16" />
        </div>
      </div>
    );
  }

  return (
    <Card className="bg-orange-50 border-orange-100 shadow-none p-3">
      <div className="flex flex-col items-start">
        <div className="flex items-center gap-1.5 mb-1">
          <Flame className="h-4 w-4 text-orange-500" />
          <span className="text-xs font-medium text-orange-600">Streak</span>
        </div>
        <div className="text-lg font-bold text-gray-900">
          {`${streak} Day${streak !== 1 ? "s" : ""}`}
        </div>
      </div>
    </Card>
  );
};
