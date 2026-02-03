import { useEffect, useState } from "react";
import { Storage } from "@plasmohq/storage";

import { STORAGE_KEYS } from "~constants/storage";
import type { SyncStateStorage } from "~types/storage";

const storage = new Storage({ area: "local" });

export function useSync() {
  const [syncState, setSyncState] = useState<SyncStateStorage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if syncing on mount
    const checkSyncState = async () => {
      const state = await storage.get<SyncStateStorage>(STORAGE_KEYS.SYNC_STATE);

      if (state?.isSyncing) {
        // Check if sync state is stale (older than 5 minutes)
        const now = Date.now();
        const STALE_THRESHOLD = 5 * 60 * 1000; // 5 minutes

        if (state.startedAt && now - state.startedAt > STALE_THRESHOLD) {
          // Sync is stale, clear it
          console.warn("Detected stale sync state, clearing...");
          await storage.remove(STORAGE_KEYS.SYNC_STATE);
          setSyncState(null);
        } else {
          setSyncState(state);
        }
      } else {
        setSyncState(null);
      }

      setIsLoading(false);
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
          startedAt: message.progress.startedAt || Date.now(),
        });
      } else if (message.type === "SYNC_COMPLETE" || message.type === "SYNC_ERROR") {
        // Clear sync state when sync completes
        console.log("Sync completed or error, clearing state");
        setSyncState(null);
        storage.remove(STORAGE_KEYS.SYNC_STATE);
      }
    };

    chrome.runtime.onMessage.addListener(listener);

    return () => {
      chrome.runtime.onMessage.removeListener(listener);
    };
  }, []);

  return {
    syncState,
    isLoading,
    isSyncing: syncState?.isSyncing ?? false,
  };
}
