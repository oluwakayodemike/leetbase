import React from "react";
import { IoCloseCircle } from "react-icons/io5";

import "~style.css";

import { Button } from "~components/buttton";

function AuthFailurePage() {
  return (
    <div className="plasmo-min-h-screen plasmo-bg-background plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-font-sans plasmo-text-foreground plasmo-p-4">
      <div className="plasmo-w-full plasmo-max-w-md plasmo-bg-card plasmo-shadow-lg plasmo-rounded-xl plasmo-p-8 plasmo-text-center plasmo-border plasmo-border-border">
        <div className="plasmo-flex plasmo-justify-center plasmo-mb-6">
          <div className="plasmo-bg-red-100 plasmo-p-4 plasmo-rounded-full">
            <IoCloseCircle className="plasmo-w-16 plasmo-h-16 plasmo-text-destructive" />
          </div>
        </div>

        <h1 className="plasmo-text-2xl plasmo-font-bold plasmo-mb-2">Authentication Failed</h1>

        <p className="plasmo-text-muted-foreground plasmo-mb-8">
          We couldn't verify your account. Please check your internet connection or try logging in
          again.
        </p>

        <Button className="plasmo-w-full" onClick={() => window.close()}>
          Close Tab
        </Button>
      </div>
    </div>
  );
}

export default AuthFailurePage;
