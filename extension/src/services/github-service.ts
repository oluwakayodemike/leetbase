import axios from "axios";

import { GITHUB_CONFIG } from "~config";
import type { LeetCodeProblem } from "~types/leetcode";
import type { GitHubTokenResponse, GitHubUser, GitHubFileUpdateRequest } from "~types/github";

export const GitHubService = {
  getAuthUrl: async () => {
    const params = new URLSearchParams({
      client_id: GITHUB_CONFIG.CLIENT_ID,
      redirect_uri: GITHUB_CONFIG.REDIRECT_URI,
      scope: GITHUB_CONFIG.SCOPES.join(" "),
    });
    return `${GITHUB_CONFIG.AUTHORIZE_URL}?${params.toString()}`;
  },

  exchangeCodeForToken: async (code: string): Promise<GitHubTokenResponse> => {
    try {
      const response = await axios.post<GitHubTokenResponse>(
        GITHUB_CONFIG.ACCESS_TOKEN_URL,
        {
          client_id: GITHUB_CONFIG.CLIENT_ID,
          client_secret: GITHUB_CONFIG.CLIENT_SECRET,
          code,
          redirect_uri: GITHUB_CONFIG.REDIRECT_URI,
        },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data as any;
      if (data.error) {
        throw new Error(data.error_description || data.error);
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Failed to exchange token: ${error.response?.data?.error_description || error.message}`
        );
      }
      throw error;
    }
  },

  getUserInfo: async (accessToken: string): Promise<GitHubUser> => {
    try {
      const response = await axios.get<GitHubUser>(GITHUB_CONFIG.USER_INFO_URL, {
        headers: {
          Authorization: `token ${accessToken}`,
          Accept: "application/json",
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Failed to fetch user info: ${error.message}`);
      }
      throw error;
    }
  },

  createOrUpdateFile: async (
    accessToken: string,
    owner: string,
    repo: string,
    path: string,
    content: string,
    message: string
  ): Promise<void> => {
    try {
      let sha: string | undefined;
      let existingContent: string | undefined;

      try {
        const { data } = await axios.get(
          `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
          {
            headers: {
              Authorization: `token ${accessToken}`,
              Accept: "application/json",
            },
          }
        );
        sha = data.sha;
        if (data.content && data.encoding === "base64") {
          existingContent = new TextDecoder().decode(
            Uint8Array.from(atob(data.content.replace(/\n/g, "")), (c) => c.charCodeAt(0))
          );
        }
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status !== 404) {
          throw new Error(
            `Failed to fetch existing file: ${error.response?.data?.message || error.message}`
          );
        }
      }

      if (existingContent && existingContent === content) {
        return;
      }

      const contentEncoded = btoa(
        new TextEncoder()
          .encode(content)
          .reduce((data, byte) => data + String.fromCharCode(byte), "")
      );

      const requestBody: GitHubFileUpdateRequest = {
        message,
        content: contentEncoded,
      };

      if (sha) {
        requestBody.sha = sha;
      }

      await axios.put(
        `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
        requestBody,
        {
          headers: {
            Authorization: `token ${accessToken}`,
            Accept: "application/json",
          },
        }
      );
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Failed to create/update file: ${error.response?.data?.message || error.message}`
        );
      }
      throw error;
    }
  },

  checkFileExists: async (
    accessToken: string,
    owner: string,
    repo: string,
    path: string
  ): Promise<boolean> => {
    try {
      await axios.get(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
        headers: {
          Authorization: `token ${accessToken}`,
          Accept: "application/json",
        },
      });
      return true;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return false;
      }
      return false;
    }
  },

  updateReadme: async (
    accessToken: string,
    owner: string,
    repo: string,
    problem: LeetCodeProblem,
    solutionPath: string
  ): Promise<void> => {
    const readmePath = "README.md";
    const header =
      "A collection of LeetCode questions to ace the coding interview! - Created using [LeetBase](https://github.com/Adedoyin-Emmanuel/leetbase)";
    const tableHeader =
      "| Number | Title | Difficulty | Category | Solution |\n| --- | --- | --- | --- | --- |";

    try {
      let sha: string | undefined;
      let content = "";

      try {
        const { data } = await axios.get(
          `https://api.github.com/repos/${owner}/${repo}/contents/${readmePath}`,
          {
            headers: {
              Authorization: `token ${accessToken}`,
              Accept: "application/json",
            },
          }
        );
        sha = data.sha;
        if (data.content && data.encoding === "base64") {
          content = decodeURIComponent(escape(atob(data.content.replace(/\n/g, ""))));
        }
      } catch (error) {}

      let newContent = content;
      if (!newContent.includes("Created using [LeetBase]")) {
        newContent = `# LeetBase\n\n${header}\n\n${tableHeader}\n` + newContent;
      } else if (!newContent.includes("| Number |")) {
        newContent = newContent + `\n\n${tableHeader}\n`;
      }

      const problemId = problem.id || "0";
      const problemTitle = `[${problem.title}](${problem.url})`;
      const solutionLink = `[Code](${solutionPath})`;
      const difficulty = problem.difficulty;
      const category = problem.tags && problem.tags.length > 0 ? problem.tags[0] : "";

      const row = `| ${problemId} | ${problemTitle} | ${difficulty} | ${category} | ${solutionLink} |`;

      const escapedId = problemId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rowRegex = new RegExp(`\\|\\s*${escapedId}\\s*\\|.*`, "g");

      const existingMatch = newContent.match(rowRegex);

      // Only update if row doesn't exist or content changed
      if (existingMatch && existingMatch[0] === row) {
        return; // Row already exists with same content, skip update
      }

      if (rowRegex.test(newContent)) {
        newContent = newContent.replace(rowRegex, row);
      } else {
        newContent = newContent.trim() + "\n" + row;
      }

      await GitHubService.createOrUpdateFile(
        accessToken,
        owner,
        repo,
        readmePath,
        newContent,
        `Update README for ${problem.title}`
      );
    } catch {}
  },

  createRepository: async (
    accessToken: string,
    name: string,
    description: string = "Collection of LeetCode questions to ace the coding interview! - Created using [LeetBase](https://github.com/Adedoyin-Emmanuel/leetbase)",
    isPrivate: boolean = false
  ): Promise<void> => {
    try {
      await axios.post(
        "https://api.github.com/user/repos",
        {
          name,
          description,
          private: isPrivate,
        },
        {
          headers: {
            Authorization: `token ${accessToken}`,
            Accept: "application/vnd.github.v3+json",
          },
        }
      );
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `Failed to create repository: ${error.response?.data?.message || error.message}`
        );
      }
      throw error;
    }
  },
};
