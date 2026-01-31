import React from "react";
import { IoAlertCircle, IoReload } from "react-icons/io5";

import "~style.css";
import { Button } from "~components/buttton";

function AuthFailurePage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center font-sans text-foreground p-6">
      <div className="w-full max-w-md rounded-3xl p-10 text-center relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="bg-red-500 p-2 rounded-full shadow-lg shadow-red-500/30">
                <IoAlertCircle className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2 tracking-tight text-slate-900">
            Authentication Failed
          </h1>

          <p className="text-sm text-slate-600 font-medium">
            Oh Sugar. We couldn't connect to your GitHub account. <br />
            Please try again.
          </p>

          <div className="mt-8">
            <Button
              className="w-full h-12 text-base flex items-center justify-center gap-2"
              onClick={() => window.close()}
            >
              <IoReload className="w-4 h-4" />
              Try Again
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthFailurePage;
