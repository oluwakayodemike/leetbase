import axios from "axios";

import { GITHUB_CONFIG } from "~config";
import type { GitHubTokenResponse, GitHubUser } from "~types/github";

export const GitHubService = {
  getAuthUrl: () => {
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
        },
        {
          headers: {
            Accept: "application/json",
          },
        }
      );

      // Axios throws on non-2xx by default, so we check for API-level errors in 200 responses if any
      const data = response.data as any; // Cast to any to check for potential error fields not in interface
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
};
