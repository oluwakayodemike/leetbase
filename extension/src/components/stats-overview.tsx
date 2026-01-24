import React from "react";

import { Card } from "./card";

export const StatsOverview: React.FC = () => {
  return (
    <Card className="plasmo-bg-gray-50 plasmo-border-gray-200 plasmo-shadow-none">
      <div className="plasmo-p-3">
        <div className="plasmo-grid plasmo-grid-cols-3 plasmo-gap-4">
          <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
            <div className="plasmo-text-xs plasmo-font-medium plasmo-text-gray-500">Easy</div>
            <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
              <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                15
              </div>
            </div>
          </div>

          <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
            <div className="plasmo-text-xs plasmo-font-medium plasmo-text-gray-500">Medium</div>
            <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
              <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                7
              </div>
            </div>
          </div>

          <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
            <div className="plasmo-text-xs plasmo-font-medium plasmo-text-gray-500">Hard</div>
            <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
              <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                3
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
