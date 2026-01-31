import { Storage } from "@plasmohq/storage";
import { useStorage } from "@plasmohq/storage/hook";

import { STORAGE_KEYS } from "~constants/storage";
import { DEFAULT_STATS, type StatsStorage } from "~types/storage";

export function useStats() {
  const [stats, setStats, { isLoading }] = useStorage<StatsStorage>(
    {
      key: STORAGE_KEYS.STATS,
      instance: new Storage({
        area: "local",
      }),
    },
    DEFAULT_STATS
  );

  return {
    stats,
    setStats,
    isLoading,
  };
}
