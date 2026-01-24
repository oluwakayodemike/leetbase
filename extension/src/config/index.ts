import { ENV } from "./env";

export const GITHUB_CONFIG = {
  CLIENT_ID: ENV.GITHUB_CLIENT_ID,
  CLIENT_SECRET: ENV.GITHUB_CLIENT_SECRET,
  REDIRECT_URI: "https://github.com",
  AUTHORIZE_URL: "https://github.com/login/oauth/authorize",
  ACCESS_TOKEN_URL: "https://github.com/login/oauth/access_token",
  USER_INFO_URL: "https://api.github.com/user",
  SCOPES: ["repo", "user"],
};
