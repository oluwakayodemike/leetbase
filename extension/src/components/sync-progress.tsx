import React from "react";

import { Spinner } from "./spinner";
import type { SyncProgressProps } from "~types/sync";

export const SyncProgressComponent: React.FC<SyncProgressProps> = ({
  current,
  synced,
  total,
  failed,
}) => {
  const progress = total > 0 ? (synced / total) * 100 : 0;

  return (
    <div className="p-3 space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-lg font-bold text-foreground">Syncing to GitHub</h2>
        </div>
        <p className="text-xs text-muted-foreground">
          This may take some time. You can close this popup. <br />
          Sync will continue in the background.
        </p>
      </div>

      <div className="border border-border rounded-lg p-3 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">Progress</span>
            <span className="text-muted-foreground text-xs">
              {synced} / {total} problems
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          {failed > 0 && <div className="text-xs text-red-500 text-right">{failed} failed</div>}
        </div>

        <div className="rounded-lg p-3 border border-gray-200">
          <div className="text-sm text-muted-foreground mb-1">Currently syncing:</div>
          <div className="flex items-center gap-2">
            <Spinner className="h-3 w-3" />
            <div className="font-medium text-xs text-foreground truncate">{current}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 font-poppins">{synced}</div>
            <div className="text-xs text-muted-foreground">Synced</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 font-poppins">{total - synced}</div>
            <div className="text-xs text-muted-foreground">Remaining</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 font-poppins">{failed}</div>
            <div className="text-xs text-muted-foreground">Failed</div>
          </div>
        </div>
      </div>
    </div>
  );
};
