export interface UserStorage {
  token: string | null;
  userInfo: any | null;
  username: string | null;
}

export interface SettingsStorage {
  addComments: boolean;
  syncMultiple: boolean;
  newSolutionsOnly: boolean;
  groupByDifficulty: boolean;
  showVideoSolutions: boolean;
}

export const DEFAULT_SETTINGS: SettingsStorage = {
  addComments: true,
  syncMultiple: true,
  newSolutionsOnly: false,
  groupByDifficulty: false,
  showVideoSolutions: true,
};
