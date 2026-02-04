import { Storage } from "@plasmohq/storage";
import { useStorage } from "@plasmohq/storage/hook";
import { useEffect, useState } from "react";

import { STORAGE_KEYS } from "~constants/storage";
import { DEFAULT_SETTINGS, type SettingsStorage } from "~types/storage";

const storage = new Storage({ area: "local" });

export function useSettings() {
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useStorage<SettingsStorage>(
    {
      key: STORAGE_KEYS.SETTINGS,
      instance: storage,
    },
    DEFAULT_SETTINGS
  );

  useEffect(() => {
    const loadSettings = async () => {
      const stored = await storage.get<SettingsStorage>(STORAGE_KEYS.SETTINGS);
      if (stored) {
        setSettings(stored);
      }
      setIsLoading(false);
    };
    loadSettings();
  }, []);

  const updateSettings = (updates: Partial<SettingsStorage>) => {
    setSettings((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const updateSetting = <K extends keyof SettingsStorage>(key: K, value: SettingsStorage[K]) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return {
    settings,
    isLoading,
    updateSettings,
    updateSetting,
  };
}
