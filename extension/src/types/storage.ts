export interface UserStorage {
  token: string | null;
  userInfo: any | null;
  username: string | null;
}

export interface SettingsStorage {
  addComments: boolean;
  syncMultiple: boolean;
  lastSynced: number | null;
  newSolutionsOnly: boolean;
  groupByDifficulty: boolean;
  showVideoSolutions: boolean;
  connectedRepo: string | null;
}

export interface StatsStorage {
  easy: number;
  medium: number;
  hard: number;
  solved: number;
}

export interface SyncStateStorage {
  isSyncing: boolean;
  current: string;
  synced: number;
  total: number;
  failed: number;
  startedAt: number; // Timestamp when sync started
}

export const DEFAULT_SETTINGS: SettingsStorage = {
  lastSynced: null,
  addComments: true,
  syncMultiple: true,
  connectedRepo: null,
  newSolutionsOnly: false,
  groupByDifficulty: false,
  showVideoSolutions: true,
};

export const DEFAULT_STATS: StatsStorage = {
  easy: 0,
  medium: 0,
  hard: 0,
  solved: 0,
};
