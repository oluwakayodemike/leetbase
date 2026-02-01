import React from "react";
import { RefreshCw } from "lucide-react";

import { Spinner } from "./spinner";

interface SyncProgressProps {
  total: number;
  failed: number;
  synced: number;
  current: string;
}

export const SyncProgressComponent: React.FC<SyncProgressProps> = ({
  current,
  synced,
  total,
  failed,
}) => {
  const progress = total > 0 ? (synced / total) * 100 : 0;

  return (
    <div className="p-5 space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <RefreshCw className="w-5 h-5 text-blue-500 animate-spin" />
          <h2 className="text-lg font-bold text-foreground">Syncing to GitHub</h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Please keep this window open while syncing...
        </p>
      </div>

      <div className="bg-card border border-border rounded-md p-4 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">Progress</span>
            <span className="text-muted-foreground">
              {synced} / {total} problems
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          {failed > 0 && <div className="text-xs text-red-500 text-right">{failed} failed</div>}
        </div>

        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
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

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
        <div className="flex items-start gap-2">
          <svg
            className="w-4 h-4 text-yellow-600 mt-0.5 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <p className="text-xs text-yellow-800">
            Don't close this popup until syncing is complete. You can minimize the browser window.
          </p>
        </div>
      </div>
    </div>
  );
};
