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

export const DEFAULT_SETTINGS: SettingsStorage = {
  lastSynced: null,
  addComments: true,
  syncMultiple: true,
  connectedRepo: null,
  newSolutionsOnly: false,
  groupByDifficulty: false,
  showVideoSolutions: true,
};
