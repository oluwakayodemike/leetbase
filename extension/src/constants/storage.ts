export const STORAGE_KEYS = {
  // Consolidated keys
  USER: "leetbase_user_data",
  SETTINGS: "leetbase_settings",

  // Keeping these for now as they might be independent or transient
  LAST_SYNCED: "leetbase_last_synced_at",
  CONNECTED_REPO: "leetbase_connected_repo",
} as const;
