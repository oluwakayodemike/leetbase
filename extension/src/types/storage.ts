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
  hard: 0,
  medium: 0,
  solved: 0,
};
