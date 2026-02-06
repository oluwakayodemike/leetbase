export interface SyncProgressProps {
  total: number;
  failed: number;
  synced: number;
  current: string;
}

export type ChromeSyncMessage =
  | {
      type: "SYNC_PROGRESS";
      progress: SyncProgressProps;
    }
  | {
      type: "SYNC_COMPLETE" | "SYNC_ERROR";
    };
