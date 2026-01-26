import { Storage } from "@plasmohq/storage";
import type { LeetCodeProblem, Submission } from "~types/leetcode";
import type { SettingsStorage, UserStorage } from "~types/storage";

import { AUTH_PAGES } from "~constants/auth";
import { CHROME_EVENTS } from "~constants/events";
import { STORAGE_KEYS } from "~constants/storage";
import { GitHubService } from "~services/github-service";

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

  let cleanSlug = problem.slug || "unknown-problem";
  cleanSlug = cleanSlug.replace(/[^a-zA-Z0-9\-_]/g, "");

  const problemId = problem.id?.padStart(4, "0") || "0000";
  const folderName = `${problemId}-${cleanSlug}`;

  let folderPathParts: string[] = [];

  if (settings.groupByDifficulty) {
    const difficulty = problem.difficulty || "Unknown";
    folderPathParts.push(difficulty);
  }

  folderPathParts.push(folderName);

  const folderPath = folderPathParts.join("/");

  let filename = `${cleanSlug}.${ext}`;
  const baseFilePath = `${folderPath}/${filename}`;

  if (settings.syncMultiple) {
    const baseFileExists = await GitHubService.checkFileExists(
      user.token,
      user.username,
      settings.connectedRepo,
      baseFilePath
    );

    if (baseFileExists) {
      const ts =
        typeof submission.timestamp === "string"
          ? parseInt(submission.timestamp)
          : submission.timestamp;
      const date = new Date(ts);
      const timestampStr =
        date.getFullYear() +
        ("0" + (date.getMonth() + 1)).slice(-2) +
        ("0" + date.getDate()).slice(-2) +
        "_" +
        ("0" + date.getHours()).slice(-2) +
        ("0" + date.getMinutes()).slice(-2) +
        ("0" + date.getSeconds()).slice(-2);

      filename = `${cleanSlug}-${timestampStr}.${ext}`;
    }
  }

  const readmeName = "README.md";
  const filePath = `${folderPath}/${filename}`;
  const readmePath = `${folderPath}/${readmeName}`;

  const commitMessage = `Solve ${problem.title}`;

  await GitHubService.createOrUpdateFile(
    user.token,
    user.username,
    settings.connectedRepo,
    filePath,
    submission.code,
    commitMessage
  );

  if (problem.description) {
    const readmeExists = await GitHubService.checkFileExists(
      user.token,
      user.username,
      settings.connectedRepo,
      readmePath
    );

    if (!readmeExists) {
      let hintsSection = "";

      if (problem.hints && problem.hints.length > 0) {
        hintsSection = `\n\n## Hints\n${problem.hints.map((h) => `- ${h}`).join("\n")}`;
      }

      const readmeTitle =
        problem.id && problem.id !== "0" ? `${problem.id}. ${problem.title}` : problem.title;
      const readmeContent = `<h2><a href="${problem.url}">${readmeTitle}</a></h2><h3>${problem.difficulty}</h3><hr>${problem.description}${hintsSection}`;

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
      }
    }
  }

  return { success: true };
}

function getExtension(language: string): string {
  const map: Record<string, string> = {
    c: "c",
    cpp: "cpp",
    rust: "rs",
    php: "php",
    ruby: "rb",
    python3: "py",
    java: "java",
    python: "py",
    kotlin: "kt",
    csharp: "cs",
    dart: "dart",
    golang: "go",
    elixir: "ex",
    racket: "rkt",
    erlang: "erl",
    scala: "scala",
    swift: "swift",
    javascript: "js",
    typescript: "ts",
  };
  return map[language?.toLowerCase()] || "txt";
}

export {};
