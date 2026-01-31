import React from "react";
import { Skeleton } from "~components/skleton";

import { useStats } from "~hooks/use-stats";
import { Card } from "./card";

export const StatsOverview: React.FC = () => {
  const { stats, isLoading } = useStats();

  return (
    <Card className="plasmo-bg-gray-50 plasmo-border-gray-200 plasmo-shadow-none">
      <div className="plasmo-p-3">
        <div className="plasmo-grid plasmo-grid-cols-3 plasmo-gap-4">
          <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
            <div className="plasmo-text-xs plasmo-font-medium plasmo-text-green-600">Easy</div>
            <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
              <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                {isLoading ? <Skeleton className="h-8 w-12" /> : stats.easy}
              </div>
            </div>
          </div>

          <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
            <div className="plasmo-text-xs plasmo-font-medium plasmo-text-yellow-600">Medium</div>
            <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
              <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                {isLoading ? <Skeleton className="h-8 w-12" /> : stats.medium}
              </div>
            </div>
          </div>

          <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
            <div className="plasmo-text-xs plasmo-font-medium plasmo-text-red-600">Hard</div>
            <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
              <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                {isLoading ? <Skeleton className="h-8 w-12" /> : stats.hard}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
