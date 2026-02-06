export interface GitHubUser {
  id: number;
  url: string;
  type: string;
  blog: string;
  login: string;
  node_id: string;
  html_url: string;
  gists_url: string;
  repos_url: string;
  followers: number;
  following: number;
  avatar_url: string;
  bio: string | null;
  created_at: string;
  updated_at: string;
  gravatar_id: string;
  name: string | null;
  starred_url: string;
  site_admin: boolean;
  events_url: string;
  email: string | null;
  public_repos: number;
  public_gists: number;
  following_url: string;
  followers_url: string;
  company: string | null;
  location: string | null;
  hireable: boolean | null;
  subscriptions_url: string;
  organizations_url: string;
  received_events_url: string;
  twitter_username: string | null;
}

export interface GitHubTokenResponse {
  scope: string;
  token_type: string;
  access_token: string;
}

export interface GitHubAuthError {
  error: string;
  error_uri?: string;
  error_description: string;
}

export interface GitHubRepo {
  id: number;
  url: string;
  size: number;
  name: string;
  fork: boolean;
  node_id: string;
  private: boolean;
  html_url: string;
  full_name: string;
  owner: GitHubUser;
  pushed_at: string;
  has_wiki: boolean;
  updated_at: string;
  created_at: string;
  has_pages: boolean;
  has_issues: boolean;
  forks_count: number;
  has_projects: boolean;
  watchers_count: number;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  description: string | null;
  license: {
    key: string;
    url: string;
    name: string;
    spdx_id: string;
    node_id: string;
  } | null;
  forks: number;
  topics: string[];
  watchers: number;
  archived: boolean;
  disabled: boolean;
  visibility: string;
  open_issues: number;
  is_template: boolean;
  has_downloads: boolean;
  allow_forking: boolean;
  default_branch: string;
  open_issues_count: number;
  mirror_url: string | null;
}

export interface GitHubContent {
  sha: string;
  url: string;
  path: string;
  name: string;
  size: number;
  git_url: string;
  html_url: string;
  _links: {
    git: string;
    html: string;
    self: string;
  };
  download_url: string;
  type: "file" | "dir";
}

export interface GitHubFileUpdateRequest {
  sha?: string;
  message: string;
  content: string;
}
