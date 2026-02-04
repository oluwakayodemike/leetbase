import React from "react";
import { Skeleton } from "~components/skleton";

import { Card } from "./card";
import { useStats } from "~hooks/use-stats";

export const StatsOverview: React.FC = () => {
  const { stats, isLoading } = useStats();

  if (isLoading) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm">
        <div className="p-3">
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center justify-between h-16">
              <Skeleton className="h-3 w-8" />
              <Skeleton className="h-8 w-12" />
            </div>
            <div className="flex flex-col items-center justify-between h-16">
              <Skeleton className="h-3 w-12" />
              <Skeleton className="h-8 w-12" />
            </div>
            <div className="flex flex-col items-center justify-between h-16">
              <Skeleton className="h-3 w-8" />
              <Skeleton className="h-8 w-12" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className="bg-gray-50 border-gray-200 shadow-none">
      <div className="p-3">
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center justify-between h-16">
            <div className="text-xs font-medium text-green-600">Easy</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-2xl font-bold text-gray-900 font-poppins leading-none">
                {stats.easy}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between h-16">
            <div className="text-xs font-medium text-yellow-600">Medium</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-2xl font-bold text-gray-900 font-poppins leading-none">
                {stats.medium}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between h-16">
            <div className="text-xs font-medium text-red-600">Hard</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="text-2xl font-bold text-gray-900 font-poppins leading-none">
                {stats.hard}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
