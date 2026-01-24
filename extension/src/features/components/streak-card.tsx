import { Flame } from "lucide-react";
import React from "react";

import { Card } from "./card";

export const StreakCard: React.FC = () => {
  return (
    <Card className="plasmo-bg-orange-50 plasmo-border-orange-100 plasmo-shadow-none plasmo-p-3">
      <div className="plasmo-flex plasmo-flex-col plasmo-items-start">
        <div className="plasmo-flex plasmo-items-center plasmo-gap-1.5 plasmo-mb-1">
          <Flame className="plasmo-h-4 plasmo-w-4 plasmo-text-orange-500" />
          <span className="plasmo-text-xs plasmo-font-medium plasmo-text-orange-600">Streak</span>
        </div>
        <div className="plasmo-text-lg plasmo-font-bold plasmo-text-gray-900">3 Days</div>
      </div>
    </Card>
  );
};
