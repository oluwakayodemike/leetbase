import { Storage } from "@plasmohq/storage";
import type { LeetCodeProblem, Submission } from "~types/leetcode";
import type { SettingsStorage, UserStorage } from "~types/storage";

import { AUTH_PAGES } from "~constants/auth";
import { STORAGE_KEYS } from "~constants/storage";
import { GitHubService } from "~services/github-service";

const storage = new Storage({
  area: "local",
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GITHUB_AUTH_CODE") {
    handleAuthCode(message.code, sender?.tab?.id);
  } else if (message.type === "SUBMIT_TO_GITHUB") {
    handleSubmitToGithub(message.payload)
      .then((res) => sendResponse(res))
      .catch((err) => sendResponse({ error: err.message }));
    return true; // Keep channel open for async response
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

async function handleSubmitToGithub(payload: { submission: Submission; problem: LeetCodeProblem }) {
  const user = await storage.get<UserStorage>(STORAGE_KEYS.USER);
  const settings = await storage.get<SettingsStorage>(STORAGE_KEYS.SETTINGS);

  if (!user?.token || !user?.username) {
    throw new Error("You must be logged in to sync with GitHub.");
  }

  if (!settings?.connectedRepo) {
    throw new Error("Please link a repository in settings first.");
  }

  const { submission, problem } = payload;
  const ext = getExtension(submission.language);

  // Sanitize slug to ensure no invalid path characters
  let cleanSlug = problem.slug || "unknown-problem";
  cleanSlug = cleanSlug.replace(/[^a-zA-Z0-9\-_]/g, ""); // Remove anything not alphanumeric, dash, or underscore

  const filename = `${cleanSlug}.${ext}`;
  const readmeName = "README.md";

  let folder = cleanSlug;

  // Construct path, ensuring no double slashes or leading slashes
  let folderPathParts: string[] = [];

  if (settings.groupByDifficulty) {
    const difficulty = problem.difficulty || "Unknown";
    folderPathParts.push(difficulty);
  }

  folderPathParts.push(folder);

  const folderPath = folderPathParts.join("/");
  const filePath = `${folderPath}/${filename}`;
  const readmePath = `${folderPath}/${readmeName}`;

  const commitMessage = `Solve ${problem.title}`;

  // 1. Upload Code
  await GitHubService.createOrUpdateFile(
    user.token,
    user.username,
    settings.connectedRepo,
    filePath,
    submission.code,
    commitMessage
  );

  // 2. Upload README (if description exists)
  if (problem.description) {
    // Format hints for README
    let hintsSection = "";
    if (problem.hints && problem.hints.length > 0) {
      hintsSection = `\n\n## Hints\n${problem.hints.map((h) => `- ${h}`).join("\n")}`;
    }

    const readmeContent = `# [${problem.title}](${problem.url})\n\n## Description\n${problem.description}${hintsSection}`;

    try {
      await GitHubService.createOrUpdateFile(
        user.token,
        user.username,
        settings.connectedRepo,
        readmePath,
        readmeContent,
        `Add README for ${problem.title}`
      );
    } catch (err) {
      console.warn("Failed to upload README:", err);
      // Don't fail the whole sync if README fails (common if it already exists or simple conflict)
    }
  }

  return { success: true };
}

function getExtension(language: string): string {
  const map: Record<string, string> = {
    python: "py",
    python3: "py",
    cpp: "cpp",
    java: "java",
    c: "c",
    csharp: "cs",
    javascript: "js",
    typescript: "ts",
    php: "php",
    swift: "swift",
    kotlin: "kt",
    dart: "dart",
    golang: "go",
    ruby: "rb",
    scala: "scala",
    rust: "rs",
    racket: "rkt",
    erlang: "erl",
    elixir: "ex",
  };
  return map[language?.toLowerCase()] || "txt";
}

export {};
