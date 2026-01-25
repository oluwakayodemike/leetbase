import React from "react";
import toast from "react-hot-toast";
import { IoLogoGithub } from "react-icons/io";
import { Storage } from "@plasmohq/storage";
import { useStorage } from "@plasmohq/storage/hook";

import { useAuth } from "~hooks/use-auth";
import { Button } from "~components/buttton";
import { StreakCard } from "~components/streak-card";
import { StatsOverview } from "~components/stats-overview";
import { RecentActivity } from "~components/recent-activity";
import { GitHubService } from "~services/github-service";
import { STORAGE_KEYS } from "~constants/storage";

export const HomeTab: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const handleAuth = async () => {
    const url = await GitHubService.getAuthUrl();
    chrome.tabs.create({ url, active: true });
  };

  if (!isAuthenticated) {
    return (
      <div className="plasmo-p-5 plasmo-h-full plasmo-flex plasmo-flex-col plasmo-justify-center plasmo-text-center plasmo-space-y-6">
        <div>
          <h2 className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900">
            Welcome Leetcoder
          </h2>
          <p className="plasmo-text-gray-500 plasmo-mt-2">
            Let's get you started, first authenticate with Github.
          </p>
        </div>

        <Button
          className="plasmo-w-full plasmo-bg-[#24292f]  plasmo-text-white plasmo-py-6 plasmo-rounded-full plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-x-2"
          onClick={handleAuth}
        >
          <IoLogoGithub className="plasmo-h-4 plasmo-w-4" />
          Authenticate with GitHub
        </Button>
      </div>
    );
  }

  return (
    <div className="plasmo-p-5 plasmo-space-y-6">
      <StatsOverview />

      <StreakCard />

      <RecentActivity />
    </div>
  );
};
