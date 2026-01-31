import React from "react";
import { Skeleton } from "~components/skleton";

import { useStats } from "~hooks/use-stats";
import { Card } from "./card";

export const StatsOverview: React.FC = () => {
  const { stats, isLoading } = useStats();

  return (
    <Card className="bg-gray-50 border-gray-200 shadow-none">
      <div className="p-3">
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center justify-between h-16">
            <div className="text-xs font-medium text-green-600">Easy</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-2xl font-bold text-gray-900 font-poppins leading-none">
                {isLoading ? <Skeleton className="h-8 w-12" /> : stats.easy}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between h-16">
            <div className="text-xs font-medium text-yellow-600">Medium</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-2xl font-bold text-gray-900 font-poppins leading-none">
                {isLoading ? <Skeleton className="h-8 w-12" /> : stats.medium}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between h-16">
            <div className="text-xs font-medium text-red-600">Hard</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-2xl font-bold text-gray-900 font-poppins leading-none">
                {isLoading ? <Skeleton className="h-8 w-12" /> : stats.hard}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
