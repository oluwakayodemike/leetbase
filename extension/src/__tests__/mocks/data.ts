import type { UserStorage, SettingsStorage, StatsStorage } from "~/types/storage";
import type { GitHubUser, GitHubRepo, GitHubTokenResponse, GitHubContent } from "~/types/github";
import type { LeetCodeProblem, Submission, LeetCodeStats, LeetCodeStreak } from "~/types/leetcode";

export const mockGitHubUser: GitHubUser = {
  id: 12345,
  type: "User",
  following: 50,
  followers: 100,
  hireable: true,
  public_gists: 5,
  gravatar_id: "",
  bio: "Test bio",
  public_repos: 20,
  login: "testuser",
  site_admin: false,
  name: "Test User",
  location: "Test City",
  company: "Test Company",
  node_id: "test_node_id",
  email: "test@example.com",
  blog: "https://testuser.dev",
  twitter_username: "testuser",
  created_at: "2020-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z",
  html_url: "https://github.com/testuser",
  url: "https://api.github.com/users/testuser",
  repos_url: "https://api.github.com/users/testuser/repos",
  avatar_url: "https://avatars.githubusercontent.com/u/12345",
  organizations_url: "https://api.github.com/users/testuser/orgs",
  followers_url: "https://api.github.com/users/testuser/followers",
  gists_url: "https://api.github.com/users/testuser/gists{/gist_id}",
  events_url: "https://api.github.com/users/testuser/events{/privacy}",
  subscriptions_url: "https://api.github.com/users/testuser/subscriptions",
  starred_url: "https://api.github.com/users/testuser/starred{/owner}{/repo}",
  received_events_url: "https://api.github.com/users/testuser/received_events",
  following_url: "https://api.github.com/users/testuser/following{/other_user}",
};

export const mockGitHubToken: GitHubTokenResponse = {
  scope: "repo,user",
  token_type: "bearer",
  access_token: "test_access_token_123",
};

export const mockGitHubRepo: GitHubRepo = {
  forks: 2,
  size: 1024,
  id: 123456,
  fork: false,
  watchers: 10,
  license: null,
  private: false,
  has_wiki: true,
  homepage: null,
  open_issues: 3,
  forks_count: 2,
  archived: false,
  disabled: false,
  has_issues: true,
  mirror_url: null,
  has_pages: false,
  watchers_count: 10,
  is_template: false,
  has_projects: true,
  has_downloads: true,
  allow_forking: true,
  stargazers_count: 10,
  visibility: "public",
  open_issues_count: 3,
  owner: mockGitHubUser,
  language: "JavaScript",
  default_branch: "main",
  name: "leetcode-solutions",
  node_id: "test_repo_node_id",
  updated_at: "2024-01-01T00:00:00Z",
  topics: ["leetcode", "algorithms"],
  pushed_at: "2024-01-15T00:00:00Z",
  created_at: "2023-01-01T00:00:00Z",
  description: "My LeetCode solutions",
  full_name: "testuser/leetcode-solutions",
  html_url: "https://github.com/testuser/leetcode-solutions",
  url: "https://api.github.com/repos/testuser/leetcode-solutions",
};

export const mockLeetCodeProblem: LeetCodeProblem = {
  id: "1",
  images: [],
  slug: "two-sum",
  title: "Two Sum",
  difficulty: "Easy",
  tags: ["Array", "Hash Table"],
  url: "https://leetcode.com/problems/two-sum/",
  hints: ["Use a hash map to store the complement"],
  description: "Given an array of integers nums and an integer target...",
};

export const mockSubmission: Submission = {
  code: "function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n}",
  language: "javascript",
  status: "Accepted",
  timestamp: Date.now(),
  problemId: "1",
};

export const mockLeetCodeStats: LeetCodeStats = {
  easy: 60,
  hard: 20,
  medium: 70,
  solved: 150,
  totalEasy: 800,
  totalHard: 700,
  totalMedium: 1700,
};

export const mockLeetCodeStreak: LeetCodeStreak = {
  currentStreak: 7,
  longestStreak: 30,
};

export const mockUserStorage: UserStorage = {
  username: "testuser",
  userInfo: mockGitHubUser,
  token: "test_access_token_123",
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
  hard: 20,
  medium: 70,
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
    git: "https://api.github.com/repos/testuser/leetcode-solutions/git/blobs/abc123",
    html: "https://github.com/testuser/leetcode-solutions/blob/main/Easy/two-sum.js",
    self: "https://api.github.com/repos/testuser/leetcode-solutions/contents/Easy/two-sum.js",
  },
};
