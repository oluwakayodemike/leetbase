import { ENV } from "./env";

export const GITHUB_CONFIG = {
  SCOPES: ["repo", "user"],
  CLIENT_ID: ENV.GITHUB_CLIENT_ID,
  CLIENT_SECRET: ENV.GITHUB_CLIENT_SECRET,
  USER_INFO_URL: "https://api.github.com/user",
  REDIRECT_URI: "https://leetbase.adedoyin.dev/callback",
  AUTHORIZE_URL: "https://github.com/login/oauth/authorize",
  ACCESS_TOKEN_URL: "https://github.com/login/oauth/access_token",
} as const;
