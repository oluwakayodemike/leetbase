import { Storage } from "@plasmohq/storage";
import { useStorage } from "@plasmohq/storage/hook";

import { STORAGE_KEYS } from "~constants/storage";
import type { UserStorage } from "~types/storage";

export function useAuth() {
  const [userData, setUserData] = useStorage<UserStorage | null>(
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

    // Explicitly update the state to reflect the change immediately
    setUserData(null);
  };

  return {
    user: userData?.username ?? null,
    token: userData?.token ?? null,
    isAuthenticated: !!userData?.token && !!userData?.username,
    logout,
  };
}
