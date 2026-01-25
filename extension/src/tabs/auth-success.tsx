import React, { useEffect, useState } from "react";
import { IoCheckmarkCircle } from "react-icons/io5";

import "~style.css";
import { Storage } from "@plasmohq/storage";
import { Button } from "~components/buttton";
import { STORAGE_KEYS } from "~constants/storage";

function AuthSuccessPage() {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const storage = new Storage({ area: "local" });
    storage.get(STORAGE_KEYS.GITHUB_USERNAME).then((name) => {
      if (typeof name === "string") {
        setUsername(name);
      }
    });
  }, []);

  return (
    <div className="plasmo-min-h-screen plasmo-bg-background plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-font-sans plasmo-text-foreground plasmo-p-4">
      <div className="plasmo-w-full plasmo-max-w-md plasmo-bg-card plasmo-shadow-lg plasmo-rounded-xl plasmo-p-8 plasmo-text-center plasmo-border plasmo-border-border">
        <div className="plasmo-flex plasmo-justify-center plasmo-mb-6">
          <div className="plasmo-bg-green-100 plasmo-p-4 plasmo-rounded-full">
            <IoCheckmarkCircle className="plasmo-w-16 plasmo-h-16 plasmo-text-green-500" />
          </div>
        </div>

        <h1 className="plasmo-text-2xl plasmo-font-bold plasmo-mb-2">Authentication Successful!</h1>

        <p className="plasmo-text-muted-foreground plasmo-mb-8">
          {username ? (
            <>
              Welcome,{" "}
              <span className="plasmo-font-semibold plasmo-text-foreground">{username}</span>!
            </>
          ) : (
            "You have successfully signed in."
          )}
          <br />
          You can now close this tab and return to the extension to start tracking your LeetCode
          progress.
        </p>

        <Button className="plasmo-w-full" onClick={() => window.close()}>
          Close Tab
        </Button>
      </div>
    </div>
  );
}

export default AuthSuccessPage;
