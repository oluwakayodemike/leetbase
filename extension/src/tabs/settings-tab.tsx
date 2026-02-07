import toast from "react-hot-toast";
import React, { useState } from "react";
import { Storage } from "@plasmohq/storage";
import { SiTypescript } from "react-icons/si";
import { Folder, RefreshCw } from "lucide-react";

import { useAuth } from "~hooks/use-auth";
import { Switch } from "~components/switch";
import { Button } from "~components/buttton";
import { getRelativeTime } from "~lib/utils";
import { SYNC_EVENTS } from "~constants/sync";
import { Spinner } from "~components/spinner";
import { STORAGE_KEYS } from "~constants/storage";
import { useSettings } from "~hooks/use-settings";
import { CHROME_EVENTS } from "~constants/events";
import type { SyncStateStorage } from "~types/storage";

const storage = new Storage({ area: "local" });

interface SettingsState {
  repoInput: string;
  repoError: string;
  isLinking: boolean;
  isSyncing: boolean;
  isStopping: boolean;
  isUnlinking: boolean;
  isLoggingOut: boolean;
  syncProgress: { current: string; synced: number; total: number; failed: number } | null;
}

export const SettingsTab = ({
  onUnlink,
  onViewChange,
}: {
  onUnlink: () => void;
  onViewChange: (view: "home" | "settings") => void;
}) => {
  const { user, token, logout } = useAuth();
  const { settings, isLoading, updateSetting } = useSettings();

  const [state, setState] = useState<SettingsState>({
    repoInput: "",
    repoError: "",
    isLinking: false,
    isSyncing: false,
    syncProgress: null,
    isUnlinking: false,
    isLoggingOut: false,
    isStopping: false,
  });

  React.useEffect(() => {
    const checkSync = async () => {
      const syncState = await storage.get<SyncStateStorage>(STORAGE_KEYS.SYNC_STATE);
      if (syncState?.isSyncing) {
        const now = Date.now();
        const STALE_THRESHOLD = 5 * 60 * 1000; // 5 minutes

        if (syncState.startedAt && now - syncState.startedAt > STALE_THRESHOLD) {
          await storage.remove(STORAGE_KEYS.SYNC_STATE);
        } else {
          setState((prev) => ({
            ...prev,
            isSyncing: true,
            syncProgress: {
              current: syncState.current,
              synced: syncState.synced,
              total: syncState.total,
              failed: syncState.failed,
            },
          }));
        }
      }
    };
    checkSync();
  }, []);

  if (isLoading) {
    return (
      <div className="p-5 flex items-center justify-center h-full">
        <Spinner />
      </div>
    );
  }

  const handleLinkRepo = async () => {
    if (!state.repoInput) {
      setState((prev) => ({ ...prev, repoError: "Please enter a repository name" }));
      return;
    }
    setState((prev) => ({ ...prev, repoError: "", isLinking: true }));

    try {
      const response = await fetch(`https://api.github.com/repos/${user}/${state.repoInput}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.v3+json",
        },
      });

      if (response.ok) {
        updateSetting("connectedRepo", state.repoInput);
        setState((prev) => ({ ...prev, repoInput: "", isLinking: false }));
        toast.success("Repository linked successfully");
      } else {
        const errorData = await response.json();
        setState((prev) => ({
          ...prev,
          repoError: errorData.message || "Failed to link repository",
          isLinking: false,
        }));
      }
    } catch (e) {
      setState((prev) => ({
        ...prev,
        repoError: "Network error. Please try again.",
        isLinking: false,
      }));
    }
  };

  const handleUnlink = () => {
    setState((prev) => ({ ...prev, isUnlinking: true }));
    setTimeout(() => {
      updateSetting("connectedRepo", null);
      setState((prev) => ({ ...prev, isUnlinking: false }));
      toast.success("Repository unlinked successfully");
      onUnlink();
    }, 500);
  };

  const handleStopSync = async () => {
    setState((prev) => ({ ...prev, isStopping: true }));
    try {
      await chrome.runtime.sendMessage({ type: CHROME_EVENTS.STOP_SYNC });
      await storage.remove(STORAGE_KEYS.SYNC_STATE);
      setState((prev) => ({ ...prev, isSyncing: false, syncProgress: null, isStopping: false }));
      toast.success("Sync stopped");
      onViewChange("home");
    } catch (error) {
      toast.error("Failed to stop sync");
      setState((prev) => ({ ...prev, isStopping: false }));
    }
  };

  const handleSync = async () => {
    setState((prev) => ({
      ...prev,
      isSyncing: true,
      syncProgress: { total: 0, synced: 0, failed: 0, current: "Initializing..." },
    }));

    const initialState: SyncStateStorage = {
      isSyncing: true,
      current: "Initializing...",
      synced: 0,
      total: 0,
      failed: 0,
      startedAt: Date.now(),
    };
    await storage.set(STORAGE_KEYS.SYNC_STATE, initialState);

    onViewChange("home");

    const progressListener = (message: any) => {
      if (message.type === SYNC_EVENTS.SYNC_PROGRESS) {
        setState((prev) => ({ ...prev, syncProgress: message.progress }));
      }
    };

    chrome.runtime.onMessage.addListener(progressListener);

    try {
      const response = await chrome.runtime.sendMessage({
        type: CHROME_EVENTS.SYNC_HISTORY,
      });

      chrome.runtime.onMessage.removeListener(progressListener);

      await storage.remove(STORAGE_KEYS.SYNC_STATE);

      if (response.error) {
        toast.error(`Sync failed: ${response.error}`);
      } else {
        toast.success(
          `Sync completed! ${response.success} problems synced${response.failed > 0 ? `, ${response.failed} failed` : ""}`
        );
        await updateSetting("lastSynced", Date.now());
      }
    } catch (error) {
      chrome.runtime.onMessage.removeListener(progressListener);
      await storage.remove(STORAGE_KEYS.SYNC_STATE);
      toast.error("Failed to sync history");
    } finally {
      setState((prev) => ({ ...prev, isSyncing: false, syncProgress: null }));
    }
  };

  const handleLogout = async () => {
    setState((prev) => ({ ...prev, isLoggingOut: true }));
    await logout();
    setState((prev) => ({ ...prev, isLoggingOut: false }));
    toast.success("Logged out successfully");
  };

  return (
    <div className="p-4 space-y-8 pb-20">
      <div className="space-y-4">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
          Sync Options
        </h2>
        <div className="space-y-4 p-4 rounded-lg border border-border">
          <div className="flex items-center justify-between">
            <span className="font-medium text-sm">Submit only new solutions</span>
            <Switch
              checked={!settings.syncMultiple}
              onCheckedChange={(val) => {
                updateSetting("syncMultiple", !val);
              }}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium text-sm max-w-[80%]">Sync multiple submissions</span>
            <Switch
              checked={settings.syncMultiple}
              onCheckedChange={(val) => {
                updateSetting("syncMultiple", val);
              }}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium text-sm">Show Youtube video solutions</span>
            <Switch
              checked={settings.showVideoSolutions}
              onCheckedChange={(val) => updateSetting("showVideoSolutions", val)}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
          Structure
        </h2>
        <div className="space-y-4 p-4 rounded-lg border border-border">
          <div className="flex items-center justify-between">
            <span className="font-medium text-sm">Group by Difficulty</span>
            <Switch
              checked={settings.groupByDifficulty}
              onCheckedChange={(val) => updateSetting("groupByDifficulty", val)}
            />
          </div>

          <div className="mt-3 bg-secondary/50 p-3 rounded-lg border border-dashed border-border">
            <div className="text-xs text-muted-foreground mb-2">File Path Preview:</div>

            <div className="font-mono text-xs text-foreground flex flex-col gap-1">
              {settings.groupByDifficulty ? (
                <>
                  <div className="flex items-center gap-2">
                    <Folder className="w-4 h-4 text-blue-500 fill-blue-500/20" />
                    <span>easy</span>
                  </div>
                  <div className="flex items-center gap-2 pl-6">
                    <Folder className="w-4 h-4 text-blue-500 fill-blue-500/20" />
                    <span>two-sum</span>
                  </div>
                  <div className="flex items-center gap-2 pl-12">
                    <SiTypescript className="w-3.5 h-3.5 text-blue-500" />
                    <span>two-sum.ts</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <Folder className="w-4 h-4 text-blue-500 fill-blue-500/20" />
                    <span>two-sum</span>
                  </div>
                  <div className="flex items-center gap-2 pl-6">
                    <SiTypescript className="w-3.5 h-3.5 text-blue-500" />
                    <span>two-sum.ts</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium text-sm">Group Daily Challenges</span>
            <Switch
              checked={settings.groupDailyChallenges}
              onCheckedChange={(val) => updateSetting("groupDailyChallenges", val)}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
          Account
        </h2>

        {!user ? null : (
          <div className="space-y-3">
            <div className="p-4 rounded-lg border border-border">
              {!settings.connectedRepo ? (
                <div className="space-y-3">
                  <div className="flex flex-col">
                    <span className="font-medium text-sm">Link Repository</span>
                    <span className="text-xs text-muted-foreground mt-0.5">
                      Enter the name of the repository you want to sync to
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={state.repoInput}
                      onChange={(e) => setState((prev) => ({ ...prev, repoInput: e.target.value }))}
                      placeholder="repository-name"
                      className="flex-1 h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    />
                    <Button onClick={handleLinkRepo} disabled={state.isLinking} className="h-9">
                      {state.isLinking ? <Spinner className="h-4 w-4" /> : "Link"}
                    </Button>
                  </div>
                  {state.repoError && <p className="text-xs text-red-500">{state.repoError}</p>}
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex flex-col flex-1 mr-4">
                    <span className="font-medium text-sm">Repository</span>
                    <span className="text-xs text-muted-foreground mt-0.5">
                      {settings.connectedRepo}
                    </span>
                  </div>
                  <Button
                    variant="destructive"
                    onClick={handleUnlink}
                    disabled={state.isUnlinking}
                    className="w-20 h-7 text-xs rounded-lg shrink-0"
                  >
                    {state.isUnlinking ? <Spinner className="h-3 w-3" /> : <>Unlink</>}
                  </Button>
                </div>
              )}
            </div>

            {settings.connectedRepo && (
              <div className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col flex-1 mr-4">
                    <span className="font-medium text-sm">View Linked Repository</span>
                    <span className="text-xs text-muted-foreground mt-0.5">
                      Open your linked repository in a new tab
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => {
                      window.open(`https://github.com/${user}/${settings.connectedRepo}`, "_blank");
                    }}
                    className="w-20 h-7 text-xs rounded-lg shrink-0"
                  >
                    View
                  </Button>
                </div>
              </div>
            )}

            <div className="p-4 rounded-lg border border-border">
              <div className="flex items-start justify-between">
                <div className="flex flex-col flex-1 mr-4">
                  <span className="font-medium text-sm">Sync History</span>
                  <span className="text-xs text-muted-foreground mt-0.5">
                    Sync your previous LeetCode submissions
                  </span>
                  {state.syncProgress && (
                    <div className="mt-2 text-xs text-muted-foreground">
                      <div className="mb-1">
                        Syncing: {state.syncProgress.synced}/{state.syncProgress.total}
                        {state.syncProgress.failed > 0 && ` (${state.syncProgress.failed} failed)`}
                      </div>
                      <div className="text-[10px] truncate">
                        Current: {state.syncProgress.current}
                      </div>
                    </div>
                  )}
                  <span className="text-[10px] text-muted-foreground mt-1.5 font-mono">
                    Last synced:{" "}
                    {settings.lastSynced ? getRelativeTime(settings.lastSynced) : "Never"}
                  </span>
                </div>
                <Button
                  variant={state.isSyncing ? "destructive" : "outline"}
                  onClick={state.isSyncing ? handleStopSync : handleSync}
                  disabled={
                    (state.isSyncing && state.isStopping) ||
                    (!state.isSyncing && !settings.connectedRepo)
                  }
                  className={`h-7 text-xs rounded-lg flex gap-2 shrink-0 ${
                    state.isSyncing ? "w-24" : "w-20"
                  }`}
                >
                  {state.isStopping ? (
                    <Spinner className="h-3 w-3" />
                  ) : state.isSyncing ? (
                    "Stop Sync"
                  ) : (
                    <>
                      <RefreshCw className="h-3 w-3" />
                      Sync
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div className="flex flex-col flex-1 mr-4">
                  <span className="font-medium text-sm">User</span>
                  <span className="text-xs text-muted-foreground mt-0.5">{user}</span>
                </div>
                <Button
                  variant="destructive"
                  onClick={handleLogout}
                  disabled={state.isLoggingOut}
                  className="w-20 h-7 text-xs rounded-lg shrink-0"
                >
                  {state.isLoggingOut ? <Spinner className="h-3 w-3" /> : "Logout"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
