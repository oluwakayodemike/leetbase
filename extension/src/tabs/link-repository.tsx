import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { IoGitNetwork } from "react-icons/io5";

import { useAuth } from "~hooks/use-auth";
import { Input } from "~components/input";
import { Button } from "~components/buttton";
import { Spinner } from "~components/spinner";
import { useSettings } from "~hooks/use-settings";

export const RepoPrompt = () => {
  const { user, token } = useAuth();
  const { updateSetting } = useSettings();

  const [viewState, setViewState] = useState({
    input: "",
    error: "",
    showInput: false,
    isLinking: false,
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
      const msg = e.response?.data?.message || "Failed to link repository";
      updateState({ error: msg });
      toast.error(msg);
    } finally {
      updateState({ isLinking: false });
    }
  };

  return (
    <div className="plasmo-p-5 plasmo-h-full plasmo-flex plasmo-flex-col plasmo-justify-center plasmo-text-center plasmo-space-y-6">
      <div>
        <h2 className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900">Link Repository</h2>
        <p className="plasmo-text-gray-500 plasmo-mt-2">
          Connect a GitHub repository to start syncing your LeetCode solutions.
        </p>
      </div>

      {!viewState.showInput ? (
        <Button
          className="plasmo-w-full plasmo-bg-[#24292f] plasmo-text-white plasmo-py-6 plasmo-rounded-full plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-x-2"
          onClick={() => updateState({ showInput: true })}
        >
          <IoGitNetwork className="plasmo-h-4 plasmo-w-4" />
          Connect Repository
        </Button>
      ) : (
        <div className="plasmo-space-y-3 plasmo-text-left">
          <div className="plasmo-flex plasmo-gap-2">
            <Input
              type="text"
              value={viewState.input}
              onChange={(e) => updateState({ input: e.target.value })}
              placeholder="repository-name"
              className="plasmo-flex-1 plasmo-h-12 plasmo-w-full plasmo-rounded-md plasmo-border plasmo-bg-white plasmo-px-4 plasmo-text-base plasmo-shadow-sm focus:plasmo-ring-0 focus-visible:plasmo-ring-0 focus-visible:plasmo-outline-none"
              autoFocus
            />
          </div>
          {viewState.error && (
            <p className="plasmo-text-xs plasmo-text-red-500 plasmo-font-medium plasmo-ml-1">
              {viewState.error}
            </p>
          )}
          <Button
            className="plasmo-w-full plasmo-bg-[#24292f] plasmo-text-white plasmo-py-6 plasmo-rounded-full plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-x-2"
            onClick={handleLinkRepo}
            disabled={viewState.isLinking}
          >
            {viewState.isLinking ? (
              <Spinner className="plasmo-h-4 plasmo-w-4 plasmo-text-white" />
            ) : (
              "Link Repository"
            )}
          </Button>
        </div>
      )}
    </div>
  );
};
