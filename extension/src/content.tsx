import { useEffect, useRef, useState } from "react";

import { Toast } from "~components/toast";
import { LeetCodeDOMService } from "~services/leetcode-dom";

import cssText from "data-text:~style.css";
import type { PlasmoCSConfig } from "plasmo";

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
  css: ["font.css"],
};

export const getStyle = (): HTMLStyleElement => {
  const baseFontSize = 16;

  let updatedCssText = cssText.replaceAll(":root", ":host(plasmo-csui)");
  const remRegex = /([\d.]+)rem/g;
  updatedCssText = updatedCssText.replace(remRegex, (match, remValue) => {
    const pixelsValue = parseFloat(remValue) * baseFontSize;

    return `${pixelsValue}px`;
  });

  const styleElement = document.createElement("style");
  styleElement.textContent = updatedCssText;
  return styleElement;
};

const PlasmoOverlay = () => {
  const attachedButtons = useRef(new WeakSet<Element>());
  const [toastState, setToastState] = useState<{
    visible: boolean;
    message: string;
    type: "success" | "error" | "loading";
  }>({
    visible: false, // Hidden by default
    message: "",
    type: "success",
  });

  const showToast = (message: string, type: "success" | "error" | "loading") => {
    setToastState({ visible: true, message, type });
  };

  const hideToast = () => {
    setToastState((prev) => ({ ...prev, visible: false }));
  };

  useEffect(() => {
    const handleSubmit = async () => {
      // 1. Wait for result
      const result = await LeetCodeDOMService.waitForSubmissionResult();

      if (result && result.textContent === "Accepted") {
        try {
          // 2. Extract Data
          const problem = await LeetCodeDOMService.extractProblemData();
          const submission = await LeetCodeDOMService.extractSubmissionData();

          showToast("Syncing to GitHub...", "loading");

          // 3. Send to Background
          const response = await chrome.runtime.sendMessage({
            type: "SUBMIT_TO_GITHUB",
            payload: { problem, submission },
          });

          if (response?.error) {
            showToast(`Sync failed: ${response.error}`, "error");
          } else {
            showToast("Synced to GitHub!", "success");
          }
        } catch (error) {
          console.error("Sync Error:", error);
          showToast("An error occurred while syncing.", "error");
        }
      }
    };

    const attachHandler = () => {
      const submitBtn = document.querySelector('button[data-e2e-locator="console-submit-button"]');
      if (submitBtn && !attachedButtons.current.has(submitBtn)) {
        submitBtn.addEventListener("click", handleSubmit);
        attachedButtons.current.add(submitBtn);
      }
    };

    const intervalId = setInterval(attachHandler, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="plasmo-z-50 plasmo-fixed plasmo-top-4 plasmo-right-4">
      <Toast
        message={toastState.message}
        type={toastState.type}
        visible={toastState.visible}
        onClose={hideToast}
      />
    </div>
  );
};

export default PlasmoOverlay;
