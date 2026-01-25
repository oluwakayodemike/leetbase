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
    <div className="plasmo-min-h-screen plasmo-w-full plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-font-sans plasmo-text-foreground plasmo-p-6">
      <div className="plasmo-w-full plasmo-max-w-md plasmo-rounded-3xl plasmo-p-10 plasmo-text-center plasmo-relative plasmo-overflow-hidden">
        <div className="plasmo-relative plasmo-z-10">
          <div className="plasmo-flex plasmo-justify-center plasmo-mb-6">
            <div className="plasmo-relative">
              <div className="plasmo-bg-green-500 plasmo-p-2 plasmo-rounded-full plasmo-shadow-lg plasmo-shadow-green-500/30">
                <IoCheckmarkCircle className="plasmo-w-10 plasmo-h-10 plasmo-text-white" />
              </div>
            </div>
          </div>

          <h1 className="plasmo-text-3xl plasmo-font-bold plasmo-mb-2 plasmo-tracking-tight plasmo-text-slate-900">
            You're all set!
          </h1>

          <p className="plasmo-text-sm plasmo-text-slate-600 plasmo-font-medium">
            Authentication successful for <span className="plasmo-font-semibold">{username}</span>
          </p>

          <div className="plasmo-mt-8">
            <Button
              className="plasmo-w-full plasmo-h-12 plasmo-text-base"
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
