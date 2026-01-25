import { Storage } from "@plasmohq/storage";

import { AUTH_PAGES } from "~constants/auth";
import { STORAGE_KEYS } from "~constants/storage";
import { GitHubService } from "~services/github-service";

const storage = new Storage({
  area: "local",
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GITHUB_AUTH_CODE") {
    handleAuthCode(message.code, sender?.tab?.id);
  }
  return true;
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

export {};
