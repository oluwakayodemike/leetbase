import React from "react";
import { useQuery } from "@tanstack/react-query";

import { Button } from "./buttton";
import { Skeleton } from "./skleton";
import { LeetCodeAPIService, type RecentSubmission } from "~services/leetcode-api.service";

const getTimeAgo = (timestamp: string) => {
  const now = Date.now();
  const submittedAt = parseInt(timestamp) * 1000;
  const diff = now - submittedAt;

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return "Just now";
};

export const RecentActivity: React.FC = () => {
  const { data: submissions = [], isLoading } = useQuery({
    queryKey: ["leetcode-recent-activity"],
    queryFn: async () => {
      return await LeetCodeAPIService.getRecentSubmissions(undefined, 3);
    },
  });

  const handleViewAll = async () => {
    const username = await LeetCodeAPIService.detectUsername();
    if (username) {
      chrome.tabs.create({ url: `https://leetcode.com/${username}` });
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          Recent Activity
        </h2>
        <Button
          variant="ghost"
          className="h-auto p-0 text-xs text-primary hover:bg-gray-100 px-2 py-1 rounded-md transition-colors"
          onClick={handleViewAll}
        >
          View All
        </Button>
      </div>

      <div className="space-y-2">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg bg-white border border-gray-100"
            >
              <Skeleton className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" />
              <div className="flex-1 min-w-0 space-y-1.5">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-12" />
              </div>
              <Skeleton className="h-3 w-10 flex-shrink-0" />
            </div>
          ))
        ) : submissions.length === 0 ? (
          <div className="text-center text-sm text-gray-500 py-4">No recent submissions</div>
        ) : (
          submissions.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg bg-white border border-gray-100 hover:border-gray-200 transition-colors"
            >
              <div
                className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                  item.difficulty === "Easy"
                    ? "bg-green-500"
                    : item.difficulty === "Medium"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
                <span className="text-[10px] text-gray-500">{item.lang}</span>
              </div>
              <span className="text-[10px] text-gray-400 whitespace-nowrap flex-shrink-0">
                {getTimeAgo(item.timestamp)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
