import React from "react";
import { IoAlertCircle, IoReload } from "react-icons/io5";

import "~style.css";

import { Button } from "~components/buttton";

function AuthFailurePage() {
  return (
    <div className="plasmo-min-h-screen plasmo-w-full plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-font-sans plasmo-text-foreground plasmo-p-6">
      <div className="plasmo-w-full plasmo-max-w-md plasmo-rounded-3xl plasmo-p-10 plasmo-text-center plasmo-relative plasmo-overflow-hidden">
        <div className="plasmo-relative plasmo-z-10">
          <div className="plasmo-flex plasmo-justify-center plasmo-mb-6">
            <div className="plasmo-relative">
              <div className="plasmo-bg-red-500 plasmo-p-2 plasmo-rounded-full plasmo-shadow-lg plasmo-shadow-red-500/30">
                <IoAlertCircle className="plasmo-w-10 plasmo-h-10 plasmo-text-white" />
              </div>
            </div>
          </div>

          <h1 className="plasmo-text-3xl plasmo-font-bold plasmo-mb-2 plasmo-tracking-tight plasmo-text-slate-900">
            Authentication Failed
          </h1>

          <p className="plasmo-text-sm plasmo-text-slate-600 plasmo-font-medium">
            Oh Sugar. We couldn't connect to your GitHub account. <br />
            Please try again.
          </p>

          <div className="plasmo-mt-8">
            <Button
              className="plasmo-w-full plasmo-h-12 plasmo-text-base plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-2"
              onClick={() => window.close()}
            >
              <IoReload className="plasmo-w-4 plasmo-h-4" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthFailurePage;
