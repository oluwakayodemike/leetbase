import { Storage } from "@plasmohq/storage";

import { AUTH_PAGES } from "~constants/auth";
import { SYNC_EVENTS } from "~constants/sync";
import { FEEDBACK_URLS } from "~constants/url";
import { CHROME_EVENTS } from "~constants/events";
import { STORAGE_KEYS } from "~constants/storage";
import type { SyncProgressProps } from "~types/sync";
import { GitHubService } from "~services/github-service";
import { YouTubeService } from "~services/youtube-service";
import { GitHubFileService } from "~services/github-file-service";
import type { LeetCodeProblem, Submission } from "~types/leetcode";
import { SyncHistoryService } from "~services/sync-history-service";
import type { SettingsStorage, UserStorage, SyncStateStorage } from "~types/storage";

const storage = new Storage({
  area: "local",
});

chrome.runtime.setUninstallURL(FEEDBACK_URLS.UNINSTALL_SURVEY);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case CHROME_EVENTS.GITHUB_AUTH_CODE:
      handleAuthCode(message.code, sender?.tab?.id);
      break;

    case CHROME_EVENTS.SUBMIT_TO_GITHUB:
      handleSubmitToGithub(message.payload)
        .then((res) => sendResponse(res))
        .catch((err) => sendResponse({ error: err.message }));
      return true;

    case CHROME_EVENTS.SYNC_HISTORY:
      handleSyncHistory(message.onProgress)
        .then((res) => sendResponse(res))
        .catch((err) => sendResponse({ error: err.message }));
      return true;

    case CHROME_EVENTS.STOP_SYNC:
      handleStopSync();
      sendResponse({ success: true });
      return true;

    case CHROME_EVENTS.LEETCODE_SUBMISSION: {
      const listener = (details: chrome.webNavigation.WebNavigationTransitionCallbackDetails) => {
        /* This matches /submissions/12345/ or /submissions/detail/12345 */
        const match = details.url.match(/\/submissions\/(?:detail\/)?(\d+)\//);
        if (match && match[1]) {
          const submissionId = match[1];
          sendResponse({ submissionId });
          chrome.webNavigation.onHistoryStateUpdated.removeListener(listener);
        }
      };

      chrome.webNavigation.onHistoryStateUpdated.addListener(listener, {
        url: [{ hostSuffix: "leetcode.com", pathContains: "submissions" }],
      });

      return true;
    }

    case CHROME_EVENTS.FETCH_YOUTUBE_ID:
      YouTubeService.fetchVideos(message.query)
        .then((videos) => sendResponse({ videos }))
        .catch((err) => sendResponse({ error: err.message }));
      return true;

    default:
      return true;
  }
});

async function handleAuthCode(code: string, tabId?: number) {
  try {
    const tokenResponse = await GitHubService.exchangeCodeForToken(code);

    const userInfo = await GitHubService.getUserInfo(tokenResponse.access_token);

    await storage.set(STORAGE_KEYS.USER, {
      token: tokenResponse.access_token,
      username: userInfo.login,
      userInfo,
    });

    if (tabId) {
      chrome.tabs.update(tabId, {
        url: chrome.runtime.getURL(AUTH_PAGES.SUCCESS),
      });
    }
  } catch (error) {
    if (tabId) {
      chrome.tabs.update(tabId, {
        url: chrome.runtime.getURL(AUTH_PAGES.FAILURE),
      });
    }
  }
}

async function handleSubmitToGithub(payload: {
  submission: Submission;
  problem: LeetCodeProblem;
  isDailyChallenge?: boolean;
}) {
  const user = await storage.get<UserStorage>(STORAGE_KEYS.USER);
  const settings = await storage.get<SettingsStorage>(STORAGE_KEYS.SETTINGS);

  if (!user?.token || !user?.username) {
    throw new Error("You must be logged in to sync with GitHub.");
  }

  if (!settings?.connectedRepo) {
    throw new Error("Please link a repository in settings first.");
  }

  const { submission, problem, isDailyChallenge } = payload;

  const result = await GitHubFileService.syncSubmissionToGitHub(
    user.token,
    user.username,
    settings.connectedRepo,
    problem,
    submission,
    {
      groupByDifficulty: settings.groupByDifficulty,
      syncMultiple: settings.syncMultiple,
      groupDailyChallenges: settings.groupDailyChallenges,
    },
    isDailyChallenge
  );

  return { success: true, skipped: result.skipped };
}

let syncCancelled = false;

async function handleStopSync() {
  syncCancelled = true;
  await storage.remove(STORAGE_KEYS.SYNC_STATE);
  chrome.runtime.sendMessage({ type: "SYNC_COMPLETE" });
}

async function handleSyncHistory(onProgress?: (progress: SyncProgressProps) => void) {
  syncCancelled = false;
  const user = await storage.get<UserStorage>(STORAGE_KEYS.USER);
  const settings = await storage.get<SettingsStorage>(STORAGE_KEYS.SETTINGS);

  if (!user?.token || !user?.username) {
    throw new Error("You must be logged in to sync history.");
  }

  if (!settings?.connectedRepo) {
    throw new Error("Please link a repository in settings first.");
  }

  const progressCallback = async (progress: SyncProgressProps) => {
    if (syncCancelled) {
      throw new Error("Sync cancelled by user");
    }

    const existingState = await storage.get<SyncStateStorage>(STORAGE_KEYS.SYNC_STATE);

    await storage.set(STORAGE_KEYS.SYNC_STATE, {
      isSyncing: true,
      current: progress.current,
      synced: progress.synced,
      total: progress.total,
      failed: progress.failed,
      status: "syncing",
      startedAt: existingState?.startedAt || Date.now(),
    });

    chrome.runtime.sendMessage({
      progress,
      type: SYNC_EVENTS.SYNC_PROGRESS,
    });
  };

  try {
    const result = await SyncHistoryService.syncAllSolvedProblems(
      user.token,
      user.username,
      settings.connectedRepo,
      {
        groupByDifficulty: settings.groupByDifficulty,
        syncMultiple: settings.syncMultiple,
      },
      progressCallback
    );

    const finalState = await storage.get<SyncStateStorage>(STORAGE_KEYS.SYNC_STATE);
    if (finalState) {
      await storage.set(STORAGE_KEYS.SYNC_STATE, {
        ...finalState,
        status: "completed",
        isSyncing: false,
      });
    }

    const currentSettings = await storage.get<SettingsStorage>(STORAGE_KEYS.SETTINGS);
    await storage.set(STORAGE_KEYS.SETTINGS, { ...currentSettings, lastSynced: Date.now() });

    chrome.runtime.sendMessage({
      type: SYNC_EVENTS.SYNC_COMPLETE,
    });

    return result;
  } catch (error) {
    const finalState = await storage.get<SyncStateStorage>(STORAGE_KEYS.SYNC_STATE);
    if (finalState) {
      await storage.set(STORAGE_KEYS.SYNC_STATE, {
        ...finalState,
        status: "error",
        isSyncing: false,
        error: error.message,
      });
    }

    const currentSettings = await storage.get<SettingsStorage>(STORAGE_KEYS.SETTINGS);
    await storage.set(STORAGE_KEYS.SETTINGS, { ...currentSettings, lastSynced: Date.now() });
    chrome.runtime.sendMessage({
      type: SYNC_EVENTS.SYNC_ERROR,
    });

    throw error;
  }
}

export {};
