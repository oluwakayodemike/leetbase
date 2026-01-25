import axios from "axios";

import { GITHUB_CONFIG } from "~config";
import type { GitHubTokenResponse, GitHubUser } from "~types/github";

// Helper functions for PKCE
function generateLogString(length = 64) {
  const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
  let result = "";
  const values = new Uint8Array(length);
  crypto.getRandomValues(values);
  for (let i = 0; i < length; i++) {
    result += charset[values[i] % charset.length];
  }
  return result;
}

async function generateCodeChallenge(verifier: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return base64UrlEncode(new Uint8Array(hash));
}

function base64UrlEncode(array: Uint8Array) {
  let str = "";
  for (let i = 0; i < array.length; i++) {
    str += String.fromCharCode(array[i]);
  }
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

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
      // Use application/json for modern GitHub API interaction, or keep x-www-form-urlencoded if preferred.
      // GitHub accepts JSON if Accept header is set.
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
