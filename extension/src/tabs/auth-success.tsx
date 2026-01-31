import React, { useEffect, useState } from "react";
import { IoCheckmarkCircle } from "react-icons/io5";

import "~style.css";
import { Storage } from "@plasmohq/storage";
import { Button } from "~components/buttton";
import { STORAGE_KEYS } from "~constants/storage";
import type { UserStorage } from "~types/storage";

function AuthSuccessPage() {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const storage = new Storage({ area: "local" });
    storage.get<UserStorage>(STORAGE_KEYS.USER).then((userData) => {
      if (userData?.username) {
        setUsername(userData.username);
      }
    });
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center font-sans text-foreground p-6">
      <div className="w-full max-w-md rounded-3xl p-10 text-center relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="bg-green-500 p-2 rounded-full shadow-lg shadow-green-500/30">
                <IoCheckmarkCircle className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2 tracking-tight text-slate-900">
            You're all set!
          </h1>

          <p className="text-sm text-slate-600 font-medium">
            Authentication successful for <span className="font-semibold">{username}</span>
          </p>

          <div className="mt-8">
            <Button
              className="w-full h-12 text-base"
              onClick={() => window.close()}
            >
              Return to Extension
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthSuccessPage;
