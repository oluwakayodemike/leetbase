import toast from "react-hot-toast";
import { Folder, RefreshCw } from "lucide-react";
import React, { useState, useEffect } from "react";
import { SiTypescript, SiGithub } from "react-icons/si";

import { Switch } from "~components/switch";
import { Button } from "~components/buttton";
import { Spinner } from "~components/spinner";
import { STORAGE_KEYS } from "~constants/storage";
import { GitHubService } from "~services/github-service";

export const SettingsTab = () => {
  const [addComments, setAddComments] = useState(true);
  const [user, setUser] = useState<string | null>(null);
  const [syncMultiple, setSyncMultiple] = useState(true);
  const [newSolutionsOnly, setNewSolutionsOnly] = useState(false);
  const [groupByDifficulty, setGroupByDifficulty] = useState(false);
  const [showVideoSolutions, setShowVideoSolutions] = useState(true);

  const [isSyncing, setIsSyncing] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (chrome?.storage?.local) {
      chrome.storage.local.get(STORAGE_KEYS.GITHUB_USERNAME, (res) => {
        if (res && res[STORAGE_KEYS.GITHUB_USERNAME]) {
          setUser(res[STORAGE_KEYS.GITHUB_USERNAME]);
        }
      });
    }

    const listener = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string
    ) => {
      if (areaName === "local" && changes[STORAGE_KEYS.GITHUB_USERNAME]) {
        setUser(changes[STORAGE_KEYS.GITHUB_USERNAME].newValue);
      }
    };

    if (chrome?.storage?.onChanged) {
      chrome.storage.onChanged.addListener(listener);
      return () => chrome.storage.onChanged.removeListener(listener);
    }
  }, []);

  const handleAuth = () => {
    const url = GitHubService.getAuthUrl();
    chrome.tabs.create({ url, active: true });
  };

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast.success("Sync history completed");
    }, 2000);
  };

  const handleUnlink = () => {
    setIsUnlinking(true);
    setTimeout(() => {
      setIsUnlinking(false);
      toast.success("Repository unlinked successfully");
    }, 2000);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      chrome.storage.local.remove([STORAGE_KEYS.GITHUB_USERNAME, STORAGE_KEYS.GITHUB_TOKEN], () => {
        setUser(null);
        setIsLoggingOut(false);
        toast.success("Logged out successfully");
      });
    }, 1000);
  };

  return (
    <div className="plasmo-p-5 plasmo-space-y-8 plasmo-pb-20">
      <div className="plasmo-space-y-4">
        <h2 className="plasmo-text-xs plasmo-font-bold plasmo-text-muted-foreground plasmo-uppercase plasmo-tracking-wider">
          Sync Options
        </h2>
        <div className="plasmo-space-y-4 plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">Submit only new solutions</span>
            <Switch checked={newSolutionsOnly} onCheckedChange={setNewSolutionsOnly} />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm plasmo-max-w-[80%]">
              Sync multiple submissions
            </span>
            <Switch checked={syncMultiple} onCheckedChange={setSyncMultiple} />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">Add comments to code</span>
            <Switch checked={addComments} onCheckedChange={setAddComments} />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">Show Youtube video solutions</span>
            <Switch checked={showVideoSolutions} onCheckedChange={setShowVideoSolutions} />
          </div>
        </div>
      </div>

      <div className="plasmo-space-y-4">
        <h2 className="plasmo-text-xs plasmo-font-bold plasmo-text-muted-foreground plasmo-uppercase plasmo-tracking-wider">
          Structure
        </h2>
        <div className="plasmo-space-y-4 plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">Group by Difficulty</span>
            <Switch checked={groupByDifficulty} onCheckedChange={setGroupByDifficulty} />
          </div>

          <div className="plasmo-mt-3 plasmo-bg-secondary/50 plasmo-p-3 plasmo-rounded-lg plasmo-border plasmo-border-dashed plasmo-border-border">
            <div className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mb-2">
              File Path Preview:
            </div>

            <div className="plasmo-font-mono plasmo-text-xs plasmo-text-foreground plasmo-flex plasmo-flex-col plasmo-gap-1">
              {groupByDifficulty ? (
                <>
                  <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
                    <Folder className="plasmo-w-4 plasmo-h-4 plasmo-text-blue-500 fill-blue-500/20" />
                    <span>Easy</span>
                  </div>
                  <div className="plasmo-flex plasmo-items-center plasmo-gap-2 plasmo-pl-6">
                    <Folder className="plasmo-w-4 plasmo-h-4 plasmo-text-blue-500 fill-blue-500/20" />
                    <span>Two-Sum</span>
                  </div>
                  <div className="plasmo-flex plasmo-items-center plasmo-gap-2 plasmo-pl-12">
                    <SiTypescript className="plasmo-w-3.5 plasmo-h-3.5 plasmo-text-blue-500" />
                    <span>two-sum.ts</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
                    <Folder className="plasmo-w-4 plasmo-h-4 plasmo-text-blue-500 fill-blue-500/20" />
                    <span>Two-Sum</span>
                  </div>
                  <div className="plasmo-flex plasmo-items-center plasmo-gap-2 plasmo-pl-6">
                    <SiTypescript className="plasmo-w-3.5 plasmo-h-3.5 plasmo-text-blue-500" />
                    <span>two-sum.ts</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="plasmo-space-y-4">
        <h2 className="plasmo-text-xs plasmo-font-bold plasmo-text-muted-foreground plasmo-uppercase plasmo-tracking-wider">
          Account
        </h2>

        {!user ? (
          <div className="plasmo-bg-card plasmo-p-6 plasmo-rounded-xl plasmo-border plasmo-border-border plasmo-flex plasmo-flex-col plasmo-items-center plasmo-text-center">
            <div className="plasmo-bg-secondary/50 plasmo-p-3 plasmo-rounded-full plasmo-mb-4">
              <SiGithub className="plasmo-w-6 plasmo-h-6" />
            </div>
            <h3 className="plasmo-font-medium plasmo-mb-2">Connect GitHub</h3>
            <p className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mb-4">
              Link your GitHub account to sync your LeetCode submissions automatically.
            </p>
            <Button onClick={handleAuth} className="plasmo-w-full">
              Authenticate with GitHub
            </Button>
          </div>
        ) : (
          <div className="plasmo-space-y-3">
            <div className="plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
              <div className="plasmo-flex plasmo-items-start plasmo-justify-between">
                <div className="plasmo-flex plasmo-flex-col plasmo-flex-1 plasmo-mr-4">
                  <span className="plasmo-font-medium plasmo-text-sm">Sync History</span>
                  <span className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mt-0.5">
                    Sync your previous LeetCode submissions
                  </span>
                  <span className="plasmo-text-[10px] plasmo-text-muted-foreground plasmo-mt-1.5 plasmo-font-mono">
                    Last synced: 2 hours ago
                  </span>
                </div>
                <Button
                  variant="outline"
                  onClick={handleSync}
                  disabled={isSyncing}
                  className="plasmo-w-20 plasmo-h-7 plasmo-text-xs plasmo-rounded-lg plasmo-border-primary/20 plasmo-text-primary hover:plasmo-bg-primary/5 plasmo-flex plasmo-gap-2 plasmo-shrink-0"
                >
                  {isSyncing ? (
                    <Spinner className="plasmo-h-3 plasmo-w-3 plasmo-text-primary" />
                  ) : (
                    <>
                      <RefreshCw className="plasmo-h-3 plasmo-w-3" />
                      Sync Now
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
              <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
                <div className="plasmo-flex plasmo-flex-col plasmo-flex-1 plasmo-mr-4">
                  <span className="plasmo-font-medium plasmo-text-sm">Repository</span>
                  <span className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mt-0.5">
                    Connected to leetcode
                  </span>
                </div>
                <Button
                  variant="outline"
                  onClick={handleUnlink}
                  disabled={isUnlinking}
                  className="plasmo-w-20 plasmo-h-7 plasmo-text-xs plasmo-rounded-lg plasmo-border-destructive/20 plasmo-text-destructive hover:plasmo-bg-destructive/5 plasmo-shrink-0"
                >
                  {isUnlinking ? (
                    <Spinner className="plasmo-h-3 plasmo-w-3 plasmo-text-destructive" />
                  ) : (
                    "Unlink"
                  )}
                </Button>
              </div>
            </div>

            <div className="plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
              <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
                <div className="plasmo-flex plasmo-flex-col plasmo-flex-1 plasmo-mr-4">
                  <span className="plasmo-font-medium plasmo-text-sm">User</span>
                  <span className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mt-0.5">
                    {user}
                  </span>
                </div>
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="plasmo-w-20 plasmo-h-7 plasmo-text-xs plasmo-rounded-md plasmo-border-destructive/20 plasmo-text-destructive hover:plasmo-bg-destructive/5 plasmo-shrink-0"
                >
                  {isLoggingOut ? (
                    <Spinner className="plasmo-h-3 plasmo-w-3 plasmo-text-destructive" />
                  ) : (
                    "Logout"
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
