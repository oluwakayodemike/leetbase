import { GitHubService } from "./github-service";
import type { LeetCodeProblem, Submission } from "~types/leetcode";

export class GitHubFileService {
  static async syncSubmissionToGitHub(
    token: string,
    username: string,
    repo: string,
    problem: LeetCodeProblem,
    submission: Submission,
    settings: {
      groupByDifficulty?: boolean;
      syncMultiple?: boolean;
      groupDailyChallenges?: boolean;
    },
    isDailyChallenge?: boolean
  ): Promise<{ skipped: boolean }> {
    const ext = GitHubFileService.getExtension(submission.language);

    let cleanSlug = problem.slug || "unknown-problem";
    cleanSlug = cleanSlug.replace(/[^a-zA-Z0-9\-_]/g, "");

    const problemId = problem.id?.padStart(4, "0") || "0000";
    const folderName = `${problemId}-${cleanSlug}`;

    let folderPathParts: string[] = [];

    if (settings.groupDailyChallenges && isDailyChallenge) {
      folderPathParts.push("daily-challenges");
      if (settings.groupByDifficulty) {
        const difficulty = problem.difficulty?.toLowerCase() || "unknown";
        folderPathParts.push(difficulty);
      }
    } else if (settings.groupByDifficulty) {
      const difficulty = problem.difficulty?.toLowerCase() || "unknown";
      folderPathParts.push(difficulty);
    }

    folderPathParts.push(folderName);

    const folderPath = folderPathParts.join("/");

    let filename = `${cleanSlug}.${ext}`;
    const baseFilePath = `${folderPath}/${filename}`;

    if (!settings.syncMultiple) {
      const fileExists = await GitHubService.checkFileExists(token, username, repo, baseFilePath);
      if (fileExists) {
        return { skipped: true };
      }
    }

    if (settings.syncMultiple) {
      const baseFileExists = await GitHubService.checkFileExists(
        token,
        username,
        repo,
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
          "-" +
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
      token,
      username,
      repo,
      filePath,
      submission.code,
      commitMessage
    );

    if (problem.description) {
      const readmeExists = await GitHubService.checkFileExists(token, username, repo, readmePath);

      if (!readmeExists) {
        let hintsSection = "";

        if (problem.hints && problem.hints.length > 0) {
          hintsSection = `\n\n<p><strong>Hints</strong></p>\n<ul>\n${problem.hints.map((h) => `<li>${h}</li>`).join("\n")}\n</ul>`;
        }

        const readmeTitle =
          problem.id && problem.id !== "0" ? `${problem.id}. ${problem.title}` : problem.title;
        const readmeContent = `<h2><a href="${problem.url}">${readmeTitle}</a></h2><h3>${problem.difficulty}</h3><hr>${problem.description}${hintsSection}`;

        try {
          await GitHubService.createOrUpdateFile(
            token,
            username,
            repo,
            readmePath,
            readmeContent,
            `Add README for ${problem.title}`
          );
        } catch (err) {
          console.warn("Failed to upload README:", err);
        }
      }
    }

    await GitHubService.updateReadme(token, username, repo, problem, filePath);

    return { skipped: false };
  }

  static getExtension(language: string): string {
    const map: Record<string, string> = {
      c: "c",
      go: "go",
      rust: "rs",
      php: "php",
      ruby: "rb",
      sql: "sql",
      "c#": "cs",
      cpp: "cpp",
      "c++": "cpp",
      python: "py",
      java: "java",
      kotlin: "kt",
      csharp: "cs",
      golang: "go",
      elixir: "ex",
      dart: "dart",
      racket: "rkt",
      python3: "py",
      erlang: "erl",
      scala: "scala",
      swift: "swift",
      javascript: "js",
      typescript: "ts",
    };
    return map[language?.toLowerCase()] || "txt";
  }
}
