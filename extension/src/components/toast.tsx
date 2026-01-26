import React, { useEffect } from "react";

interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
  type: "success" | "error" | "loading";
}

export const Toast = ({ message, type, visible, onClose }: ToastProps) => {
  useEffect(() => {
    if (visible && type !== "loading") {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, type, onClose]);

  if (!visible) return null;

  const bgColors = {
    success: "plasmo-bg-green-500",
    error: "plasmo-bg-red-500",
    loading: "plasmo-bg-blue-500",
  };

  const icons = {
    success: (
      <svg className="plasmo-w-5 plasmo-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="plasmo-w-5 plasmo-h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    ),
    loading: (
      <svg className="plasmo-w-5 plasmo-h-5 plasmo-animate-spin" fill="none" viewBox="0 0 24 24">
        <circle
          className="plasmo-opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="plasmo-opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
    ),
  };

  return (
    <div className="plasmo-fixed plasmo-top-4 plasmo-right-4 plasmo-z-[9999] plasmo-animate-in plasmo-fade-in plasmo-slide-in-from-top-2">
      <div
        className={`${bgColors[type]} plasmo-text-white plasmo-px-4 plasmo-py-3 plasmo-rounded-lg plasmo-shadow-lg plasmo-flex plasmo-items-center plasmo-gap-3 plasmo-min-w-[300px]`}
      >
        {icons[type]}
        <span className="plasmo-text-sm plasmo-font-medium">{message}</span>
        {type !== "loading" && (
          <button
            onClick={onClose}
            className="plasmo-ml-auto plasmo-text-white/80 hover:plasmo-text-white"
          >
            <svg
              className="plasmo-w-4 plasmo-h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};
