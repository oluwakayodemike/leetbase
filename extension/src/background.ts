import { Storage } from "@plasmohq/storage";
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

    // Fetch user info to verify and get username
    const userInfo = await GitHubService.getUserInfo(tokenResponse.access_token);

    await storage.set(STORAGE_KEYS.GITHUB_TOKEN, tokenResponse.access_token);
    await storage.set(STORAGE_KEYS.GITHUB_USERNAME, userInfo.login);
    await storage.set(STORAGE_KEYS.GITHUB_USER_INFO, userInfo);

    console.log("LeetBase: Authentication successful for:", userInfo.login);

    // Close the auth tab if successful
    if (tabId) {
      chrome.tabs.remove(tabId);
    }
  } catch (error) {
    console.error("LeetBase: Authentication failed:", error);
  }
}

export {};
