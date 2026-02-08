import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import { Storage } from "@plasmohq/storage";

import { SYNC_EVENTS } from "~constants/sync";
import { STORAGE_KEYS } from "~constants/storage";
import type { ChromeSyncMessage } from "~types/sync";
import type { SyncStateStorage } from "~types/storage";

const storage = new Storage({ area: "local" });

export function useSync() {
  const [syncState, setSyncState] = useState<SyncStateStorage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const completedRef = useRef(false);

  useEffect(() => {
    const checkSyncState = async () => {
      const state = await storage.get<SyncStateStorage>(STORAGE_KEYS.SYNC_STATE);

      if (state?.status === "completed") {
        toast.success("Sync history completed!");
        await storage.remove(STORAGE_KEYS.SYNC_STATE);
        setSyncState(null);
      } else if (state?.status === "error") {
        toast.error(`Sync history failed: ${state.error || "Unknown error"}`);
        await storage.remove(STORAGE_KEYS.SYNC_STATE);
        setSyncState(null);
      } else if (state?.isSyncing || state?.status === "syncing") {
        const now = Date.now();
        const STALE_THRESHOLD = 5 * 60 * 1000; // 5 minutes

        if (state.startedAt && now - state.startedAt > STALE_THRESHOLD) {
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

    const listener = (message: ChromeSyncMessage) => {
      if (message.type === SYNC_EVENTS.SYNC_PROGRESS) {
        setSyncState((prev) => ({
          isSyncing: true,
          status: "syncing",
          current: message.progress.current,
          synced: message.progress.synced,
          total: message.progress.total,
          failed: message.progress.failed,
          startedAt: prev?.startedAt || Date.now(),
        }));
      } else if (
        message.type === SYNC_EVENTS.SYNC_COMPLETE ||
        message.type === SYNC_EVENTS.SYNC_ERROR
      ) {
        if (!completedRef.current) {
          completedRef.current = true;
          setSyncState(null);
          storage.remove(STORAGE_KEYS.SYNC_STATE);

          if (message.type === SYNC_EVENTS.SYNC_COMPLETE) {
            toast.success("Sync history completed!");
          } else {
            toast.error("Sync history failed.");
          }
        }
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
