import React from "react";
import toast from "react-hot-toast";
import { IoLogoGithub } from "react-icons/io";

import { Card } from "../components/card";
import { Button } from "../components/buttton";

export const HomeTab: React.FC = () => {
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return (
      <div className="plasmo-p-5 plasmo-h-full plasmo-flex plasmo-flex-col plasmo-justify-center plasmo-text-center plasmo-space-y-6">
        <div>
          <h2 className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900">
            Welcome Leetcoder
          </h2>
          <p className="plasmo-text-gray-500 plasmo-mt-2">
            Let's get you started, first authenticate with Github.
          </p>
        </div>

        <Button
          className="plasmo-w-full plasmo-bg-[#24292f]  plasmo-text-white plasmo-py-6 plasmo-rounded-full plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-x-2"
          onClick={() => {
            toast.success("Authenticated successfully");
            }}
        >
          <IoLogoGithub className="plasmo-h-4 plasmo-w-4" />
          Authenticate with GitHub
        </Button>
      </div>
    );
  }

  return (
    <div className="plasmo-p-5 plasmo-space-y-6">
      <Card className="plasmo-bg-gray-50 plasmo-border-gray-200 plasmo-shadow-none">
        <div className="plasmo-p-3">
          <div className="plasmo-grid plasmo-grid-cols-3 plasmo-gap-4">
            <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
              <div className="plasmo-text-xs plasmo-font-medium plasmo-text-gray-500">Easy</div>
              <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
                <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                  15
                </div>
              </div>
            </div>

            <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
              <div className="plasmo-text-xs plasmo-font-medium plasmo-text-gray-500">Medium</div>
              <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
                <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                  7
                </div>
              </div>
            </div>

            <div className="plasmo-flex plasmo-flex-col plasmo-items-center plasmo-justify-between plasmo-h-16">
              <div className="plasmo-text-xs plasmo-font-medium plasmo-text-gray-500">Hard</div>
              <div className="plasmo-flex-1 plasmo-flex plasmo-items-center plasmo-justify-center">
                <div className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900 font-poppins plasmo-leading-none">
                  3
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
