import type { GitHubUser, GitHubRepo, GitHubTokenResponse, GitHubContent } from "~/types/github";
import type { LeetCodeProblem, Submission, LeetCodeStats, LeetCodeStreak } from "~/types/leetcode";
import type { UserStorage, SettingsStorage, StatsStorage } from "~/types/storage";

export const mockGitHubUser: GitHubUser = {
  id: 12345,
  login: "testuser",
  name: "Test User",
  avatar_url: "https://avatars.githubusercontent.com/u/12345",
  html_url: "https://github.com/testuser",
  type: "User",
  site_admin: false,
  bio: "Test bio",
  blog: "https://testuser.dev",
  company: "Test Company",
  email: "test@example.com",
  followers: 100,
  following: 50,
  public_repos: 20,
  public_gists: 5,
  created_at: "2020-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
  location: "Test City",
  hireable: true,
  twitter_username: "testuser",
  url: "https://api.github.com/users/testuser",
  node_id: "test_node_id",
  gists_url: "https://api.github.com/users/testuser/gists{/gist_id}",
  starred_url: "https://api.github.com/users/testuser/starred{/owner}{/repo}",
  subscriptions_url: "https://api.github.com/users/testuser/subscriptions",
  organizations_url: "https://api.github.com/users/testuser/orgs",
  repos_url: "https://api.github.com/users/testuser/repos",
  events_url: "https://api.github.com/users/testuser/events{/privacy}",
  received_events_url: "https://api.github.com/users/testuser/received_events",
  followers_url: "https://api.github.com/users/testuser/followers",
  following_url: "https://api.github.com/users/testuser/following{/other_user}",
  gravatar_id: "",
};

export const mockGitHubToken: GitHubTokenResponse = {
  access_token: "test_access_token_123",
  token_type: "bearer",
  scope: "repo,user",
};

export const mockGitHubRepo: GitHubRepo = {
  id: 123456,
  name: "leetcode-solutions",
  full_name: "testuser/leetcode-solutions",
  owner: mockGitHubUser,
  private: false,
  html_url: "https://github.com/testuser/leetcode-solutions",
  description: "My LeetCode solutions",
  fork: false,
  url: "https://api.github.com/repos/testuser/leetcode-solutions",
  created_at: "2023-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
  pushed_at: "2024-01-15T00:00:00Z",
  homepage: null,
  size: 1024,
  stargazers_count: 10,
  watchers_count: 10,
  language: "JavaScript",
  has_issues: true,
  has_projects: true,
  has_downloads: true,
  has_wiki: true,
  has_pages: false,
  forks_count: 2,
  mirror_url: null,
  archived: false,
  disabled: false,
  open_issues_count: 3,
  license: null,
  allow_forking: true,
  is_template: false,
  topics: ["leetcode", "algorithms"],
  visibility: "public",
  forks: 2,
  open_issues: 3,
  watchers: 10,
  default_branch: "main",
  node_id: "test_repo_node_id",
};

export const mockLeetCodeProblem: LeetCodeProblem = {
  id: "1",
  title: "Two Sum",
  slug: "two-sum",
  difficulty: "Easy",
  description: "Given an array of integers nums and an integer target...",
  tags: ["Array", "Hash Table"],
  hints: ["Use a hash map to store the complement"],
  images: [],
  url: "https://leetcode.com/problems/two-sum/",
};

export const mockSubmission: Submission = {
  code: "function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n}",
  language: "javascript",
  status: "Accepted",
  timestamp: Date.now(),
  problemId: "1",
};

export const mockLeetCodeStats: LeetCodeStats = {
  solved: 150,
  easy: 60,
  medium: 70,
  hard: 20,
  totalEasy: 800,
  totalMedium: 1700,
  totalHard: 700,
};

export const mockLeetCodeStreak: LeetCodeStreak = {
  currentStreak: 7,
  longestStreak: 30,
};

export const mockUserStorage: UserStorage = {
  token: "test_access_token_123",
  username: "testuser",
  userInfo: mockGitHubUser,
};

export const mockSettingsStorage: SettingsStorage = {
  syncMultiple: false,
  groupByDifficulty: true,
  showVideoSolutions: true,
  connectedRepo: "leetcode-solutions",
  lastSynced: Date.now() - 3600000, // 1 hour ago
};

export const mockStatsStorage: StatsStorage = {
  easy: 60,
  medium: 70,
  hard: 20,
  solved: 150,
};

export const mockGitHubContent: GitHubContent = {
  sha: "abc123",
  url: "https://api.github.com/repos/testuser/leetcode-solutions/contents/Easy/two-sum.js",
  path: "Easy/two-sum.js",
  name: "two-sum.js",
  size: 300,
  type: "file",
  git_url: "https://api.github.com/repos/testuser/leetcode-solutions/git/blobs/abc123",
  html_url: "https://github.com/testuser/leetcode-solutions/blob/main/Easy/two-sum.js",
  download_url:
    "https://raw.githubusercontent.com/testuser/leetcode-solutions/main/Easy/two-sum.js",
  _links: {
    self: "https://api.github.com/repos/testuser/leetcode-solutions/contents/Easy/two-sum.js",
    git: "https://api.github.com/repos/testuser/leetcode-solutions/git/blobs/abc123",
    html: "https://github.com/testuser/leetcode-solutions/blob/main/Easy/two-sum.js",
  },
};
