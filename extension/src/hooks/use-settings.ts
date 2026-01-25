import { Storage } from "@plasmohq/storage";
import { useStorage } from "@plasmohq/storage/hook";

import { STORAGE_KEYS } from "~constants/storage";
import { DEFAULT_SETTINGS, type SettingsStorage } from "~types/storage";

export function useSettings() {
  const [settings, setSettings] = useStorage<SettingsStorage>(
    {
      key: STORAGE_KEYS.SETTINGS,
      instance: new Storage({
        area: "local",
      }),
    },
    DEFAULT_SETTINGS
  );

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
    updateSettings,
    updateSetting,
  };
}
