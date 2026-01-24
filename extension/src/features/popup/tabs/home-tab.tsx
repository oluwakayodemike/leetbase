import React from "react";
import toast from "react-hot-toast";
import { IoLogoGithub } from "react-icons/io";
import { Flame, Target } from "lucide-react";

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
      {/* Stats Overview */}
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

      {/* Streak & Consistency */}
      <div className="plasmo-grid plasmo-grid-cols-2 plasmo-gap-4">
        <Card className="plasmo-bg-orange-50 plasmo-border-orange-100 plasmo-shadow-none plasmo-p-3">
          <div className="plasmo-flex plasmo-flex-col plasmo-items-start">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-1.5 plasmo-mb-1">
              <Flame className="plasmo-h-4 plasmo-w-4 plasmo-text-orange-500" />
              <span className="plasmo-text-xs plasmo-font-medium plasmo-text-orange-600">
                Streak
              </span>
            </div>
            <div className="plasmo-text-lg plasmo-font-bold plasmo-text-gray-900">3 Days</div>
          </div>
        </Card>

        <Card className="plasmo-bg-blue-50 plasmo-border-blue-100 plasmo-shadow-none plasmo-p-3">
          <div className="plasmo-flex plasmo-flex-col plasmo-items-start">
            <div className="plasmo-flex plasmo-items-center plasmo-gap-1.5 plasmo-mb-1">
              <Target className="plasmo-h-4 plasmo-w-4 plasmo-text-blue-500" />
              <span className="plasmo-text-xs plasmo-font-medium plasmo-text-blue-600">
                Daily Goal
              </span>
            </div>
            <div className="plasmo-text-lg plasmo-font-bold plasmo-text-gray-900">1 / 2</div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="plasmo-space-y-3">
        <div className="plasmo-flex plasmo-items-center plasmo-justify-between">
          <h2 className="plasmo-text-xs plasmo-font-bold plasmo-text-gray-500 plasmo-uppercase plasmo-tracking-wider">
            Recent Activity
          </h2>
          <Button
            variant="ghost"
            className="plasmo-h-auto plasmo-p-0 plasmo-text-xs plasmo-text-blue-600 hover:plasmo-text-blue-700"
          >
            View All
          </Button>
        </div>

        <div className="plasmo-space-y-2">
          {[
            {
              title: "Two Sum",
              diff: "Easy",
              lang: "Python",
              time: "2h ago",
              color: "text-green-600",
              bg: "bg-green-100",
            },
            {
              title: "Add Two Numbers",
              diff: "Medium",
              lang: "TypeScript",
              time: "5h ago",
              color: "text-yellow-600",
              bg: "bg-yellow-100",
            },
            {
              title: "Valid Parentheses",
              diff: "Easy",
              lang: "Python",
              time: "1d ago",
              color: "text-green-600",
              bg: "bg-green-100",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="plasmo-flex plasmo-items-center plasmo-justify-between plasmo-p-3 plasmo-rounded-lg plasmo-bg-white plasmo-border plasmo-border-gray-100 hover:plasmo-border-gray-200 plasmo-transition-colors"
            >
              <div className="plasmo-flex plasmo-items-center plasmo-gap-3">
                <div
                  className={`plasmo-w-1.5 plasmo-h-1.5 plasmo-rounded-full ${
                    item.diff === "Easy" ? "plasmo-bg-green-500" : "plasmo-bg-yellow-500"
                  }`}
                />
                <div className="plasmo-flex plasmo-flex-col">
                  <span className="plasmo-text-sm plasmo-font-medium plasmo-text-gray-900">
                    {item.title}
                  </span>
                  <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
                    <span className="plasmo-text-[10px] plasmo-text-gray-500">{item.lang}</span>
                  </div>
                </div>
              </div>
              <span className="plasmo-text-[10px] plasmo-text-gray-400">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
