import type { PlasmoCSConfig } from "plasmo";
import { useEffect, useState } from "react";

import { LeetCodeDOMService } from "~services/leetcode-dom"

export const config: PlasmoCSConfig = {
  matches: ["https://leetcode.com/problems/*"],
  run_at: "document_idle",
};

export default function LeetCodeListener() {
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    const init = async () => {
      // Wait for usage of the page
      const observer = new MutationObserver((mutations) => {
        const submitBtn = document.querySelector(
          'button[data-e2e-locator="console-submit-button"]'
        );
        if (submitBtn && !isListening) {
          submitBtn.addEventListener("click", handleSubmit);
          setIsListening(true);
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      // Initial check
      const submitBtn = document.querySelector('button[data-e2e-locator="console-submit-button"]');
      if (submitBtn) {
        submitBtn.addEventListener("click", handleSubmit);
        setIsListening(true);
      }
    };

    init();
  }, [isListening]);

  const handleSubmit = async () => {
    // 1. Wait for result
    const resultElement = await LeetCodeDOMService.waitForSubmissionResult();

    // 2. Check if accepted
    if (resultElement && resultElement.textContent === "Accepted") {
      console.log("LeetBase: Solution Accepted!");

      // 3. Extract Data
      const problemData = await LeetCodeDOMService.extractProblemData();
      const submissionData = await LeetCodeDOMService.extractSubmissionData();

      console.log("LeetBase: Extracted Data", { problemData, submissionData });

      // 4. TODO: Show Modal if enabled
      // 5. TODO: Open Github push flow
    }
  };

  return null; // This component is logical only for now, modal will be separate or conditionally rendered here
}
