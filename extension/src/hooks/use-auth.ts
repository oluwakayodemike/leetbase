import { Storage } from "@plasmohq/storage";
import { useStorage } from "@plasmohq/storage/hook";

import { STORAGE_KEYS } from "~constants/storage";
import type { UserStorage } from "~types/storage";

export function useAuth() {
  const [userData, setUserData, { isLoading }] = useStorage<UserStorage | null>(
    {
      key: STORAGE_KEYS.USER,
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
    await storage.remove(STORAGE_KEYS.USER);

    setUserData(null);
  };

  return {
    logout,
    isLoading: isLoading,
    token: userData?.token ?? null,
    user: userData?.username ?? null,
    isAuthenticated: !!userData?.token && !!userData?.username,
  };
}
