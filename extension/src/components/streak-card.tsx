import React, { useEffect, useState } from "react";
import { Flame } from "lucide-react";

import { Card } from "./card";
import { Skeleton } from "./skleton";
import { LeetCodeAPIService } from "~services/leetcode-api.service";

export const StreakCard: React.FC = () => {
  const [streak, setStreak] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStreak = async () => {
      try {
        const streakData = await LeetCodeAPIService.getUserStreak();
        if (streakData) {
          setStreak(streakData.currentStreak);
        }
      } catch (error) {
        console.error("Failed to fetch streak:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStreak();
  }, []);

  if (isLoading) {
    return (
      <Card className="bg-orange-50 border-orange-100 shadow-none p-3">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-1.5 mb-1">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-3 w-12" />
          </div>
          <Skeleton className="h-7 w-16" />
        </div>
      </Card>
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
