import React, { useState } from "react";
import { RefreshCw } from "lucide-react";

import { Switch } from "../components/switch";
import { Button } from "../components/buttton";

export const SettingsTab = () => {
  const [newSolutionsOnly, setNewSolutionsOnly] = useState(false);
  const [syncMultiple, setSyncMultiple] = useState(true);
  const [addComments, setAddComments] = useState(true);
  const [groupByDifficulty, setGroupByDifficulty] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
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
            <span className="plasmo-font-medium plasmo-text-sm">
              Submit only new solutions
            </span>
            <Switch
              checked={newSolutionsOnly}
              onCheckedChange={setNewSolutionsOnly}
            />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm plasmo-max-w-[80%]">
              Sync multiple submissions
            </span>
            <Switch checked={syncMultiple} onCheckedChange={setSyncMultiple} />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">
              Add comments to code
            </span>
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
            <span className="plasmo-font-medium plasmo-text-sm">
              Group by Difficulty
            </span>
            <Switch
              checked={groupByDifficulty}
              onCheckedChange={setGroupByDifficulty}
            />
          </div>

          {/* File Preview */}
          <div className="plasmo-mt-3 plasmo-bg-secondary/50 plasmo-p-3 plasmo-rounded-lg plasmo-border plasmo-border-dashed plasmo-border-border">
            <div className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mb-1">
              File Path Preview:
            </div>
            <div className="plasmo-font-mono plasmo-text-xs plasmo-text-foreground">
              {groupByDifficulty
                ? "Easy/Two-Sum/Solution.py"
                : "Two-Sum/Solution.py"}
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
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
            <span className="plasmo-font-medium plasmo-text-sm">
              Sync History
            </span>
            <Button
              variant="outline"
              onClick={handleSync}
              className="plasmo-rounded-full plasmo-h-8 plasmo-border-primary/20 plasmo-text-primary hover:plasmo-bg-primary/5 plasmo-flex plasmo-gap-2">
              <RefreshCw
                className={`plasmo-h-3 plasmo-w-3 ${isSyncing ? "plasmo-animate-spin" : ""}`}
              />
              Sync Now
            </Button>
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
            <div className="plasmo-flex plasmo-flex-col">
              <span className="plasmo-font-medium plasmo-text-sm">
                Repository
              </span>
              <span className="plasmo-text-xs plasmo-text-muted-foreground">
                leetcode
              </span>
            </div>
            <Button
              variant="outline"
              className="plasmo-rounded-full plasmo-h-8 plasmo-border-destructive/20 plasmo-text-destructive hover:plasmo-bg-destructive/5">
              Unlink
            </Button>
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
            <div className="plasmo-flex plasmo-flex-col">
              <span className="plasmo-font-medium plasmo-text-sm">User</span>
              <span className="plasmo-text-xs plasmo-text-muted-foreground">
                Adedoyin-Emmanuel
              </span>
            </div>
            <Button
              variant="outline"
              className="plasmo-rounded-full plasmo-h-8 plasmo-border-destructive/20 plasmo-text-destructive hover:plasmo-bg-destructive/5">
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
