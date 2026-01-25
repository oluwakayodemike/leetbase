import { Storage } from "@plasmohq/storage";
import { useStorage } from "@plasmohq/storage/hook";

import { STORAGE_KEYS } from "~constants/storage";

export function useAuth() {
  const [user, setUser, { setRenderValue: setUserRenderValue }] = useStorage<string | null>(
    {
      key: STORAGE_KEYS.GITHUB_USERNAME,
      instance: new Storage({
        area: "local",
      }),
    },
    (v) => (v === undefined ? null : v)
  );

  const [token, setToken] = useStorage<string | null>(
    {
      key: STORAGE_KEYS.GITHUB_TOKEN,
      instance: new Storage({
        area: "local",
      }),
    },
    (v) => (v === undefined ? null : v)
  );

  const logout = async () => {
    const storage = new Storage({
      area: "local",
    });
    await storage.remove(STORAGE_KEYS.GITHUB_USERNAME);
    await storage.remove(STORAGE_KEYS.GITHUB_TOKEN);
    await storage.remove(STORAGE_KEYS.GITHUB_USER_INFO);

    // Explicitly update the state to reflect the change immediately
    setUser(null);
    setToken(null);
  };

  return {
    user,
    token,
    isAuthenticated: !!user && !!token,
    logout,
  };
}
