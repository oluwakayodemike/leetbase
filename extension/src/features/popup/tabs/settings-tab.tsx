import React, { useState } from "react";
import { RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

import { Switch } from "../components/switch";
import { Button } from "../components/buttton";
import { Spinner } from "../components/spinner";

export const SettingsTab = () => {
  const [newSolutionsOnly, setNewSolutionsOnly] = useState(false);
  const [syncMultiple, setSyncMultiple] = useState(true);
  const [addComments, setAddComments] = useState(true);
  const [groupByDifficulty, setGroupByDifficulty] = useState(true);

  const [isSyncing, setIsSyncing] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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
      setIsLoggingOut(false);
      toast.success("Logged out successfully");
    }, 2000);
  };

  return (
    <div className="plasmo-p-5 plasmo-space-y-8 plasmo-pb-20">
      {/* General Settings */}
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
        </div>
      </div>

      {/* Folder Structure */}
      <div className="plasmo-space-y-4">
        <h2 className="plasmo-text-xs plasmo-font-bold plasmo-text-muted-foreground plasmo-uppercase plasmo-tracking-wider">
          Structure
        </h2>
        <div className="plasmo-space-y-4 plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">Group by Difficulty</span>
            <Switch checked={groupByDifficulty} onCheckedChange={setGroupByDifficulty} />
          </div>

          {/* File Preview */}
          <div className="plasmo-mt-3 plasmo-bg-secondary/50 plasmo-p-3 plasmo-rounded-lg plasmo-border plasmo-border-dashed plasmo-border-border">
            <div className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mb-1">
              File Path Preview:
            </div>
            <div className="plasmo-font-mono plasmo-text-xs plasmo-text-foreground">
              {groupByDifficulty ? "Easy/Two-Sum/Solution.py" : "Two-Sum/Solution.py"}
            </div>
          </div>
        </div>
      </div>

      {/* Account Actions */}
      <div className="plasmo-space-y-4">
        <h2 className="plasmo-text-xs plasmo-font-bold plasmo-text-muted-foreground plasmo-uppercase plasmo-tracking-wider">
          Account
        </h2>

        <div className="plasmo-space-y-3">
          {/* Sync History */}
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
                className="plasmo-w-24 plasmo-h-7 plasmo-text-xs plasmo-rounded-lg plasmo-border-primary/20 plasmo-text-primary hover:plasmo-bg-primary/5 plasmo-flex plasmo-gap-2 plasmo-shrink-0"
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

          {/* Repository */}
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
                className="plasmo-w-24 plasmo-h-7 plasmo-text-xs plasmo-rounded-lg plasmo-border-destructive/20 plasmo-text-destructive hover:plasmo-bg-destructive/5 plasmo-shrink-0"
              >
                {isUnlinking ? (
                  <Spinner className="plasmo-h-3 plasmo-w-3 plasmo-text-destructive" />
                ) : (
                  "Unlink"
                )}
              </Button>
            </div>
          </div>

          {/* User */}
          <div className="plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
            <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
              <div className="plasmo-flex plasmo-flex-col plasmo-flex-1 plasmo-mr-4">
                <span className="plasmo-font-medium plasmo-text-sm">User</span>
                <span className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mt-0.5">
                  Adedoyin-Emmanuel
                </span>
              </div>
              <Button
                variant="outline"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="plasmo-w-24 plasmo-h-7 plasmo-text-xs plasmo-rounded-lg plasmo-border-destructive/20 plasmo-text-destructive hover:plasmo-bg-destructive/5 plasmo-shrink-0"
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
      </div>
    </div>
  );
};
