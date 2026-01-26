import type { PlasmoCSConfig } from "plasmo";
import { useEffect, useRef, useState } from "react";

import { Toast } from "~components/toast";
import cssText from "data-text:~style.css";
import { CHROME_EVENTS } from "~constants/events";
import { LeetCodeDOMService } from "~services/leetcode-dom";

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
    visible: false,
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
      const submissionId = await LeetCodeDOMService.waitForSubmissionResult();

      if (submissionId) {
        try {
          const data = await LeetCodeDOMService.fetchSubmissionData(submissionId);

          if (!data) {
            throw new Error("Failed to fetch submission details");
          }

          const { problem, submission } = data;

          showToast("Syncing to GitHub...", "loading");

          const response = await chrome.runtime.sendMessage({
            type: CHROME_EVENTS.SUBMIT_TO_GITHUB,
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
        onClose={hideToast}
        type={toastState.type}
        visible={toastState.visible}
        message={toastState.message}
      />
    </div>
  );
};

export default PlasmoOverlay;
