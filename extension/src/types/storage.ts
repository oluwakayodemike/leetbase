import type { GitHubUser } from "./github";

export interface UserStorage {
  token: string | null;
  username: string | null;
  userInfo: GitHubUser | null;
}

export interface SettingsStorage {
  syncMultiple: boolean;
  lastSynced: number | null;
  groupByDifficulty: boolean;
  showVideoSolutions: boolean;
  groupDailyChallenges: boolean;
  connectedRepo: string | null;
}

export interface StatsStorage {
  easy: number;
  hard: number;
  solved: number;
  medium: number;
}

export interface SyncStateStorage {
  total: number;
  synced: number;
  failed: number;
  current: string;
  startedAt: number;
  isSyncing: boolean;
  status?: "syncing" | "completed" | "error";
  error?: string;
}

export const DEFAULT_SETTINGS: SettingsStorage = {
  lastSynced: null,
  syncMultiple: false,
  connectedRepo: null,
  groupByDifficulty: false,
  showVideoSolutions: true,
  groupDailyChallenges: false,
};

export const DEFAULT_STATS: StatsStorage = {
  easy: 0,
  hard: 0,
  medium: 0,
  solved: 0,
};
