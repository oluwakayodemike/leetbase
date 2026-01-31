import React from "react";
import { Flame } from "lucide-react";

import { Card } from "./card";

export const StreakCard: React.FC = () => {
  return (
    <Card className="bg-orange-50 border-orange-100 shadow-none p-3">
      <div className="flex flex-col items-start">
        <div className="flex items-center gap-1.5 mb-1">
          <Flame className="h-4 w-4 text-orange-500" />
          <span className="text-xs font-medium text-orange-600">Streak</span>
        </div>
        <div className="text-lg font-bold text-gray-900">3 Days</div>
      </div>
    </Card>
  );
};
