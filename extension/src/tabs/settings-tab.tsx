import toast from "react-hot-toast";
import React, { useState } from "react";
import { SiTypescript } from "react-icons/si";
import { Folder, RefreshCw } from "lucide-react";

import { useAuth } from "~hooks/use-auth";
import { Switch } from "~components/switch";
import { Button } from "~components/buttton";
import { Spinner } from "~components/spinner";
import { useSettings } from "~hooks/use-settings";

export const SettingsTab = ({ onUnlink }: { onUnlink: () => void }) => {
  const { user, token, logout } = useAuth();
  const { settings, updateSetting } = useSettings();

  const [repoInput, setRepoInput] = useState("");
  const [repoError, setRepoError] = useState("");
  const [isLinking, setIsLinking] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLinkRepo = async () => {
    if (!repoInput) {
      setRepoError("Please enter a repository name");
      return;
    }
    setRepoError("");
    setIsLinking(true);

    try {
      const response = await fetch(`https://api.github.com/repos/${user}/${repoInput}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.v3+json",
        },
      });

      if (response.ok) {
        updateSetting("connectedRepo", repoInput);
        setRepoInput("");
        toast.success("Repository linked successfully");
      } else {
        const errorData = await response.json();
        setRepoError(errorData.message || "Failed to link repository");
      }
    } catch (e) {
      setRepoError("Network error. Please try again.");
    } finally {
      setIsLinking(false);
    }
  };

  const handleUnlink = () => {
    setIsUnlinking(true);
    // Simulate delay or immediate
    setTimeout(() => {
      updateSetting("connectedRepo", null);
      setIsUnlinking(false);
      toast.success("Repository unlinked successfully");
      onUnlink();
    }, 500);
  };

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast.success("Sync history completed");
    }, 2000);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
    setIsLoggingOut(false);
    toast.success("Logged out successfully");
  };

  return (
    <div className="plasmo-p-5 plasmo-space-y-8 plasmo-pb-20">
      {/* Sync Options & Structure sections remain same */}
      <div className="plasmo-space-y-4">
        <h2 className="plasmo-text-xs plasmo-font-bold plasmo-text-muted-foreground plasmo-uppercase plasmo-tracking-wider">
          Sync Options
        </h2>
        {/* ... (keep existing sync options) */}
        <div className="plasmo-space-y-4 plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">Submit only new solutions</span>
            <Switch
              checked={settings.newSolutionsOnly}
              onCheckedChange={(val) => updateSetting("newSolutionsOnly", val)}
            />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm plasmo-max-w-[80%]">
              Sync multiple submissions
            </span>
            <Switch
              checked={settings.syncMultiple}
              onCheckedChange={(val) => updateSetting("syncMultiple", val)}
            />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">Add comments to code</span>
            <Switch
              checked={settings.addComments}
              onCheckedChange={(val) => updateSetting("addComments", val)}
            />
          </div>

          <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
            <span className="plasmo-font-medium plasmo-text-sm">Show Youtube video solutions</span>
            <Switch
              checked={settings.showVideoSolutions}
              onCheckedChange={(val) => updateSetting("showVideoSolutions", val)}
            />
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
            <Switch
              checked={settings.groupByDifficulty}
              onCheckedChange={(val) => updateSetting("groupByDifficulty", val)}
            />
          </div>

          <div className="plasmo-mt-3 plasmo-bg-secondary/50 plasmo-p-3 plasmo-rounded-lg plasmo-border plasmo-border-dashed plasmo-border-border">
            <div className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mb-2">
              File Path Preview:
            </div>

            <div className="plasmo-font-mono plasmo-text-xs plasmo-text-foreground plasmo-flex plasmo-flex-col plasmo-gap-1">
              {settings.groupByDifficulty ? (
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

        {!user ? null : (
          <div className="plasmo-space-y-3">
            {/* Repo Linking Section */}
            <div className="plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
              {!settings.connectedRepo ? (
                <div className="plasmo-space-y-3">
                  <div className="plasmo-flex plasmo-flex-col">
                    <span className="plasmo-font-medium plasmo-text-sm">Link Repository</span>
                    <span className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mt-0.5">
                      Enter the name of the repository you want to sync to
                    </span>
                  </div>
                  <div className="plasmo-flex plasmo-gap-2">
                    <input
                      type="text"
                      value={repoInput}
                      onChange={(e) => setRepoInput(e.target.value)}
                      placeholder="repository-name"
                      className="plasmo-flex-1 plasmo-h-9 plasmo-w-full plasmo-rounded-md plasmo-border plasmo-border-input plasmo-bg-transparent plasmo-px-3 plasmo-py-1 plasmo-text-sm plasmo-shadow-sm plasmo-transition-colors file:plasmo-border-0 file:plasmo-bg-transparent file:plasmo-text-sm file:plasmo-font-medium placeholder:plasmo-text-muted-foreground focus-visible:plasmo-outline-none focus-visible:plasmo-ring-1 focus-visible:plasmo-ring-ring disabled:plasmo-cursor-not-allowed disabled:plasmo-opacity-50"
                    />
                    <Button onClick={handleLinkRepo} disabled={isLinking} className="plasmo-h-9">
                      {isLinking ? <Spinner className="plasmo-h-4 plasmo-w-4" /> : "Link"}
                    </Button>
                  </div>
                  {repoError && <p className="plasmo-text-xs plasmo-text-red-500">{repoError}</p>}
                </div>
              ) : (
                <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
                  <div className="plasmo-flex plasmo-flex-col plasmo-flex-1 plasmo-mr-4">
                    <span className="plasmo-font-medium plasmo-text-sm">Repository</span>
                    <span className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mt-0.5">
                      {settings.connectedRepo}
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
              )}
            </div>

            <div className="plasmo-bg-card plasmo-p-4 plasmo-rounded-xl plasmo-border plasmo-border-border">
              <div className="plasmo-flex plasmo-items-start plasmo-justify-between">
                <div className="plasmo-flex plasmo-flex-col plasmo-flex-1 plasmo-mr-4">
                  <span className="plasmo-font-medium plasmo-text-sm">Sync History</span>
                  <span className="plasmo-text-xs plasmo-text-muted-foreground plasmo-mt-0.5">
                    Sync your previous LeetCode submissions
                  </span>
                  <span className="plasmo-text-[10px] plasmo-text-muted-foreground plasmo-mt-1.5 plasmo-font-mono">
                    Last synced:{" "}
                    {settings.lastSynced ? new Date(settings.lastSynced).toLocaleString() : "Never"}
                  </span>
                </div>
                <Button
                  variant="outline"
                  onClick={handleSync}
                  disabled={isSyncing || !settings.connectedRepo}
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
