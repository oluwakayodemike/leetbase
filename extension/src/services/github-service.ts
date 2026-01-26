import axios from "axios";

import { GITHUB_CONFIG } from "~config";
import type { GitHubTokenResponse, GitHubUser } from "~types/github";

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
      // 1. Check if file exists to get SHA and current content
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
        // Github API returns content as base64 with newlines usually
        if (data.content && data.encoding === "base64") {
          // Clean newlines from GitHub response before decoding
          existingContent = decodeURIComponent(escape(atob(data.content.replace(/\n/g, ""))));
        }
      } catch (error) {
        // Ignored: File does not exist
      }

      // Check if content is actually different to avoid empty commits
      if (existingContent && existingContent === content) {
        // Content is identical, skip update
        return;
      }

      // 2. Create or Update file
      // Use btoa with unicode support hack
      const contentEncoded = btoa(unescape(encodeURIComponent(content)));

      await axios.put(
        `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
        {
          message,
          content: contentEncoded,
          sha,
        },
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
      return false; // Treat other errors as not found or handle strictly if needed
    }
  },
};
