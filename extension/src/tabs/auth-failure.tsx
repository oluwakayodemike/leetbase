import React from "react";
import { IoAlertCircle, IoReload } from "react-icons/io5";

import "~style.css";

import { Button } from "~components/buttton";

function AuthFailurePage() {
  return (
    <div className="plasmo-min-h-screen plasmo-w-full plasmo-bg-gradient-to-br plasmo-from-slate-50 plasmo-via-red-50 plasmo-to-orange-50 plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-center plasmo-font-sans plasmo-text-foreground plasmo-p-6">
      <div className="plasmo-w-full plasmo-max-w-md plasmo-bg-white/80 plasmo-backdrop-blur-xl plasmo-shadow-2xl plasmo-rounded-3xl plasmo-p-10 plasmo-text-center plasmo-border plasmo-border-white/50 plasmo-relative plasmo-overflow-hidden">
        {/* Decorative background circle */}
        <div className="plasmo-absolute plasmo-top-0 plasmo-left-1/2 plasmo--translate-x-1/2 plasmo--translate-y-1/2 plasmo-w-64 plasmo-h-64 plasmo-bg-red-400/10 plasmo-rounded-full plasmo-blur-3xl plasmo-pointer-events-none" />

        <div className="plasmo-relative plasmo-z-10">
          <div className="plasmo-flex plasmo-justify-center plasmo-mb-8">
            <div className="plasmo-relative">
              <div className="plasmo-absolute plasmo-inset-0 plasmo-bg-red-400 plasmo-rounded-full plasmo-blur-lg plasmo-opacity-20" />
              <div className="plasmo-bg-gradient-to-br plasmo-from-red-500 plasmo-to-red-600 plasmo-p-4 plasmo-rounded-full plasmo-shadow-lg plasmo-shadow-red-500/30">
                <IoAlertCircle className="plasmo-w-16 plasmo-h-16 plasmo-text-white" />
              </div>
            </div>
          </div>

          <h1 className="plasmo-text-3xl plasmo-font-bold plasmo-mb-3 plasmo-tracking-tight plasmo-bg-gradient-to-br plasmo-from-slate-900 plasmo-to-slate-700 plasmo-bg-clip-text plasmo-text-transparent">
            Authentication Failed
          </h1>

          <p className="plasmo-text-slate-500 plasmo-text-lg plasmo-mb-8 plasmo-leading-relaxed">
            We couldn't connect to your GitHub account. This usually happens due to a network
            interruption or if the access was denied.
          </p>

          <div className="plasmo-space-y-3">
            <Button
              className="plasmo-w-full plasmo-h-12 plasmo-text-base plasmo-bg-slate-900 hover:plasmo-bg-slate-800 plasmo-shadow-xl plasmo-shadow-slate-900/10 plasmo-transition-all hover:plasmo-scale-[1.02] active:plasmo-scale-[0.98] plasmo-rounded-xl plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-2"
              onClick={() => window.close()}
            >
              <IoReload className="plasmo-w-4 plasmo-h-4" />
              Try Again
            </Button>

            <p className="plasmo-text-xs plasmo-text-slate-400 plasmo-pt-2">
              You can close this tab and restart the process from the extension.
            </p>
          </div>
        </div>
      </div>

      <div className="plasmo-mt-10 plasmo-text-slate-400 plasmo-font-medium plasmo-text-sm plasmo-tracking-wide">
        LEETBASE EXTENSION
      </div>
    </div>
  );
}

export default AuthFailurePage;
