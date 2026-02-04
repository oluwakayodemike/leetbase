import React from "react";

import { AuthPrompt } from "./auth";
import { useAuth } from "~hooks/use-auth";
import { useSync } from "~hooks/use-sync";
import { RepoPrompt } from "./link-repository";
import { useSettings } from "~hooks/use-settings";
import { StreakCard } from "~components/streak-card";
import { GitHubService } from "~services/github-service";
import { StatsOverview } from "~components/stats-overview";
import { RecentActivity } from "~components/recent-activity";
import { SyncProgressComponent } from "~components/sync-progress";

export const HomeTab: React.FC = () => {
  const { settings } = useSettings();
  const { isAuthenticated } = useAuth();
  const { syncState, isSyncing } = useSync();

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

  if (!isSyncing && !syncState) {
    return (
      <SyncProgressComponent
        current={syncState.current}
        synced={syncState.synced}
        total={syncState.total}
        failed={syncState.failed}
      />
    );
  }

  return (
    <div className="p-5 space-y-6">
      <StatsOverview />
      <StreakCard />
      <RecentActivity />
    </div>
  );
};
