import { Storage } from "@plasmohq/storage";

import { AUTH_PAGES } from "~constants/auth";
import { SYNC_EVENTS } from "~constants/sync";
import { CHROME_EVENTS } from "~constants/events";
import { STORAGE_KEYS } from "~constants/storage";
import { GitHubService } from "~services/github-service";
import { GitHubFileService } from "~services/github-file-service";
import type { SettingsStorage, UserStorage } from "~types/storage";
import { SyncHistoryService } from "~services/sync-history-service";

const storage = new Storage({
  area: "local",
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === CHROME_EVENTS.GITHUB_AUTH_CODE) {
    handleAuthCode(message.code, sender?.tab?.id);
  } else if (message.type === CHROME_EVENTS.SUBMIT_TO_GITHUB) {
    handleSubmitToGithub(message.payload)
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ error: err.message }));
    return true;
  } else if (message.type === CHROME_EVENTS.SYNC_HISTORY) {
    handleSyncHistory(message.onProgress)
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ error: err.message }));
    return true;
  } else if (message.type === CHROME_EVENTS.STOP_SYNC) {
    handleStopSync();
    sendResponse({ success: true });
    return true;
  } else if (message.type === CHROME_EVENTS.LEETCODE_SUBMISSION) {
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
  } else if (message.type === CHROME_EVENTS.FETCH_YOUTUBE_ID) {
    fetchYoutubeVideos(message.query)
      .then((videos) => sendResponse({ videos }))
      .catch((err) => sendResponse({ error: err.message }));
    return true;
  }
  return true;
});

async function fetchYoutubeVideos(query: string): Promise<any[]> {
  try {
    const res = await fetch(
      `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
    );
    const text = await res.text();

    const match = text.match(/ytInitialData\s*=\s*({[\s\S]*?});/);
    if (!match || !match[1]) return [];

    const data = JSON.parse(match[1]);

    const sections =
      data.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents;

    if (!Array.isArray(sections)) return [];

    let results: any[] = [];

    for (const section of sections) {
      if (section.itemSectionRenderer?.contents) {
        const items = section.itemSectionRenderer.contents;

        const validVideos = items
          .filter((item: any) => item.videoRenderer && item.videoRenderer.videoId)
          .map((item: any) => {
            const v = item.videoRenderer;
            return {
              id: v.videoId,
              title: v.title?.runs?.[0]?.text || "Video Solution",
              thumbnail:
                v.thumbnail?.thumbnails?.[0]?.url ||
                `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`,
              channel: v.ownerText?.runs?.[0]?.text || "Channel",
            };
          });

        if (validVideos.length > 0) {
          results = validVideos;
          break;
        }
      }
    }

    return results.slice(0, 10);
  } catch (error) {
    return [];
  }
}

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

async function handleSubmitToGithub(payload: { submission: any; problem: any }) {
  const user = await storage.get<UserStorage>(STORAGE_KEYS.USER);
  const settings = await storage.get<SettingsStorage>(STORAGE_KEYS.SETTINGS);

  if (!user?.token || !user?.username) {
    throw new Error("You must be logged in to sync with GitHub.");
  }

  if (!settings?.connectedRepo) {
    throw new Error("Please link a repository in settings first.");
  }

  const { submission, problem } = payload;

  await GitHubFileService.syncSubmissionToGitHub(
    user.token,
    user.username,
    settings.connectedRepo,
    problem,
    submission,
    {
      groupByDifficulty: settings.groupByDifficulty,
      syncMultiple: settings.syncMultiple,
    }
  );

  return { success: true };
}

let syncCancelled = false;

async function handleStopSync() {
  syncCancelled = true;
  await storage.remove(STORAGE_KEYS.SYNC_STATE);
  chrome.runtime.sendMessage({ type: "SYNC_COMPLETE" });
}

async function handleSyncHistory(onProgress?: (progress: any) => void) {
  syncCancelled = false;
  const user = await storage.get<UserStorage>(STORAGE_KEYS.USER);
  const settings = await storage.get<SettingsStorage>(STORAGE_KEYS.SETTINGS);

  if (!user?.token || !user?.username) {
    throw new Error("You must be logged in to sync history.");
  }

  if (!settings?.connectedRepo) {
    throw new Error("Please link a repository in settings first.");
  }

  const progressCallback = async (progress: any) => {
    if (syncCancelled) {
      throw new Error("Sync cancelled by user");
    }

    const existingState = await storage.get<any>(STORAGE_KEYS.SYNC_STATE);

    await storage.set(STORAGE_KEYS.SYNC_STATE, {
      isSyncing: true,
      current: progress.current,
      synced: progress.synced,
      total: progress.total,
      failed: progress.failed,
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

    await storage.remove(STORAGE_KEYS.SYNC_STATE);

    chrome.runtime.sendMessage({
      type: SYNC_EVENTS.SYNC_COMPLETE,
    });

    return result;
  } catch (error) {
    await storage.remove(STORAGE_KEYS.SYNC_STATE);

    chrome.runtime.sendMessage({
      type: SYNC_EVENTS.SYNC_ERROR,
    });

    throw error;
  }
}

export {};
