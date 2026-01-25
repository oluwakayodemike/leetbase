import React from "react";

import { AuthPrompt } from "./auth";
import { useAuth } from "~hooks/use-auth";
import { RepoPrompt } from "./link-repository";
import { useSettings } from "~hooks/use-settings";
import { StreakCard } from "~components/streak-card";
import { GitHubService } from "~services/github-service";
import { StatsOverview } from "~components/stats-overview";
import { RecentActivity } from "~components/recent-activity";

export const HomeTab: React.FC = () => {
  const { settings } = useSettings();
  const { isAuthenticated } = useAuth();

  const handleAuth = async () => {
    const url = await GitHubService.getAuthUrl();
    chrome.tabs.create({ url, active: true });
  };

  if (!isAuthenticated) {
    return <AuthPrompt handleAuth={handleAuth} />;
  }

  if (!settings.connectedRepo) {
    return <RepoPrompt />;
  }

  return (
    <div className="plasmo-p-5 plasmo-space-y-6">
      <StatsOverview />
      <StreakCard />
      <RecentActivity />
    </div>
  );
};
