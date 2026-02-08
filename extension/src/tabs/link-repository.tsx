import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { IoGitNetwork } from "react-icons/io5";

import { useAuth } from "~hooks/use-auth";
import { Input } from "~components/input";
import { Switch } from "~components/switch";
import { Button } from "~components/buttton";
import { Spinner } from "~components/spinner";
import { useSettings } from "~hooks/use-settings";
import { GitHubService } from "~services/github-service";

export const RepoPrompt = () => {
  const { user, token } = useAuth();
  const { updateSetting } = useSettings();

  const [viewState, setViewState] = useState({
    input: "",
    error: "",
    showInput: false,
    isLinking: false,
    isPrivate: false,
    showCreatePrompt: false,
  });

  const updateState = (updates: Partial<typeof viewState>) => {
    setViewState((prev) => ({ ...prev, ...updates }));
  };

  const handleLinkRepo = async () => {
    if (!viewState.input) {
      const msg = "Please enter a repository name";
      updateState({ error: msg });
      return;
    }

    updateState({ error: "", isLinking: true });

    try {
      await axios.get(`https://api.github.com/repos/${user}/${viewState.input}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.v3+json",
        },
      });

      updateSetting("connectedRepo", viewState.input);
      updateState({ input: "" });
      toast.success("Repository linked successfully");
    } catch (e) {
      if (e.response?.status === 404) {
        updateState({ showCreatePrompt: true, isLinking: false, error: "" });
        return;
      }
      const msg = e.response?.data?.message || "Failed to link repository";
      updateState({ error: msg });
      toast.error(msg);
    } finally {
      if (!viewState.showCreatePrompt) {
        updateState({ isLinking: false });
      }
    }
  };

  const handleCreateRepo = async () => {
    updateState({ isLinking: true, error: "" });
    try {
      await GitHubService.createRepository(token!, viewState.input, undefined, viewState.isPrivate);
      updateSetting("connectedRepo", viewState.input);
      updateState({ input: "", showCreatePrompt: false, isLinking: false, isPrivate: false });
      toast.success("Repository created and linked successfully");
    } catch (e) {
      const msg = e.message || "Failed to create repository";
      updateState({ error: msg, isLinking: false });
      toast.error(msg);
    }
  };

  return (
    <div className="p-5 h-full flex flex-col justify-center text-center space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Link Repository</h2>
        <p className="text-gray-500 mt-2">
          Connect a GitHub repository to start syncing your LeetCode solutions.
        </p>
      </div>

      {!viewState.showInput ? (
        <Button
          className="w-full bg-[#24292f] text-white py-6 rounded-full flex items-center justify-center gap-x-2"
          onClick={() => updateState({ showInput: true })}
        >
          <IoGitNetwork className="h-4 w-4" />
          Connect Repository
        </Button>
      ) : viewState.showCreatePrompt ? (
        <div className="space-y-4 text-left">
          <div className="bg-orange-50 border border-orange-200 rounded-md p-3 text-sm text-orange-800">
            Repository <span className="font-semibold">{viewState.input}</span> not found. Would you
            like to create it?
          </div>
          <div className="flex items-center justify-between px-1">
            <span className="text-sm font-medium text-gray-700">Private Repository</span>
            <Switch
              checked={viewState.isPrivate}
              onCheckedChange={(val) => updateState({ isPrivate: val })}
            />
          </div>
          <Button
            onClick={handleCreateRepo}
            disabled={viewState.isLinking}
            className="w-full bg-[#24292f] text-white py-6 rounded-full flex items-center justify-center gap-x-2"
          >
            {viewState.isLinking ? (
              <Spinner className="h-4 w-4 text-white" />
            ) : (
              "Create & Link Repository"
            )}
          </Button>
          <Button
            variant="ghost"
            className="w-full text-gray-500 border py-6"
            disabled={viewState.isLinking}
            onClick={() => updateState({ showCreatePrompt: false })}
          >
            Cancel
          </Button>
        </div>
      ) : (
        <div className="space-y-3 text-left">
          <div className="flex gap-2">
            <Input
              type="text"
              value={viewState.input}
              onChange={(e) => updateState({ input: e.target.value })}
              placeholder="repository-name"
              className="flex-1 h-12 w-full rounded-md border bg-white px-4 text-base shadow-sm focus:ring-0 focus-visible:ring-0 focus-visible:outline-none"
              autoFocus
            />
          </div>
          {viewState.error && (
            <p className="text-xs text-red-500 font-medium ml-1">{viewState.error}</p>
          )}
          <Button
            className="w-full bg-[#24292f] text-white py-6 rounded-full flex items-center justify-center gap-x-2"
            onClick={handleLinkRepo}
            disabled={viewState.isLinking}
          >
            {viewState.isLinking ? <Spinner className="h-4 w-4 text-white" /> : "Link Repository"}
          </Button>
        </div>
      )}
    </div>
  );
};
