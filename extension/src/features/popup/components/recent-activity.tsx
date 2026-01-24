import React from "react";

import { Button } from "./buttton";

export const RecentActivity: React.FC = () => {
  return (
    <div className="plasmo-space-y-3">
      <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
        <h2 className="plasmo-text-xs plasmo-font-bold plasmo-text-gray-500 plasmo-uppercase plasmo-tracking-wider">
          Recent Activity
        </h2>
        <Button
          variant="ghost"
          className="plasmo-h-auto plasmo-p-0 plasmo-text-xs plasmo-text-blue-600 hover:plasmo-text-blue-700"
        >
          View All
        </Button>
      </div>

      <div className="plasmo-space-y-2">
        {[
          {
            title: "Two Sum",
            diff: "Easy",
            lang: "Python",
            time: "2h ago",
            color: "text-green-600",
            bg: "bg-green-100",
          },
          {
            title: "Add Two Numbers",
            diff: "Medium",
            lang: "TypeScript",
            time: "5h ago",
            color: "text-yellow-600",
            bg: "bg-yellow-100",
          },
          {
            title: "Valid Parentheses",
            diff: "Easy",
            lang: "Python",
            time: "1d ago",
            color: "text-green-600",
            bg: "bg-green-100",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-p-3 plasmo-rounded-lg plasmo-bg-white plasmo-border plasmo-border-gray-100 hover:plasmo-border-gray-200 plasmo-transition-colors"
          >
            <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
              <div
                className={`plasmo-w-1.5 plasmo-h-1.5 plasmo-rounded-full ${
                  item.diff === "Easy" ? "plasmo-bg-green-500" : "plasmo-bg-yellow-500"
                }`}
              />
              <div className="plasmo-flex plasmo-flex-col">
                <span className="plasmo-text-sm plasmo-font-medium plasmo-text-gray-900">
                  {item.title}
                </span>
                <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
                  <span className="plasmo-text-[10px] plasmo-text-gray-500">{item.lang}</span>
                </div>
              </div>
            </div>
            <span className="plasmo-text-[10px] plasmo-text-gray-400">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
