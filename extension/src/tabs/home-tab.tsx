import React, { useEffect, useState } from "react";
import { Storage } from "@plasmohq/storage";

import { AuthPrompt } from "./auth";
import { useAuth } from "~hooks/use-auth";
import { RepoPrompt } from "./link-repository";
import { STORAGE_KEYS } from "~constants/storage";
import { useSettings } from "~hooks/use-settings";
import { StreakCard } from "~components/streak-card";
import { GitHubService } from "~services/github-service";
import { StatsOverview } from "~components/stats-overview";
import { RecentActivity } from "~components/recent-activity";
import { SyncProgressComponent } from "~components/sync-progress";
import type { SyncStateStorage } from "~types/storage";

const storage = new Storage({ area: "local" });

export const HomeTab: React.FC = () => {
  const { settings } = useSettings();
  const { isAuthenticated } = useAuth();
  const [syncState, setSyncState] = useState<SyncStateStorage | null>(null);

  useEffect(() => {
    // Check if syncing on mount
    const checkSyncState = async () => {
      const state = await storage.get<SyncStateStorage>(STORAGE_KEYS.SYNC_STATE);
      if (state?.isSyncing) {
        setSyncState(state);
      }
    };
    checkSyncState();

    // Listen for sync progress updates
    const listener = (message: any) => {
      if (message.type === "SYNC_PROGRESS") {
        setSyncState({
          isSyncing: true,
          current: message.progress.current,
          synced: message.progress.synced,
          total: message.progress.total,
          failed: message.progress.failed,
        });
      } else if (message.type === "SYNC_COMPLETE") {
        setSyncState(null);
      }
    };

    chrome.runtime.onMessage.addListener(listener);
    return () => chrome.runtime.onMessage.removeListener(listener);
  }, []);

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

  // Show sync progress if syncing
  if (syncState?.isSyncing) {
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
