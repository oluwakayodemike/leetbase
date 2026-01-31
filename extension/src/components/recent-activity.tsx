import React from "react";

import { Button } from "./buttton";

export const RecentActivity: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          Recent Activity
        </h2>
        <Button
          variant="ghost"
          className="h-auto p-0 text-xs text-primary "
        >
          View All
        </Button>
      </div>

      <div className="space-y-2">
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
            className="flex items-center justify-between p-3 rounded-lg bg-white border border-gray-100 hover:border-gray-200 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  item.diff === "Easy" ? "bg-green-500" : "bg-yellow-500"
                }`}
              />
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-900">
                  {item.title}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-500">{item.lang}</span>
                </div>
              </div>
            </div>
            <span className="text-[10px] text-gray-400">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
