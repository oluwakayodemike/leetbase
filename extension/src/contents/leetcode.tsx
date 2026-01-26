import type { PlasmoCSConfig } from "plasmo";
import { useEffect, useState } from "react";

import { LeetCodeDOMService } from "~services/leetcode-dom";

export const config: PlasmoCSConfig = {
  matches: ["https://leetcode.com/disable-duplicate-logic"],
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
    // 1. Wait for result (returns submissionId if Accepted, null otherwise)
    const submissionId = await LeetCodeDOMService.waitForSubmissionResult();

    // 2. Check if accepted
    if (submissionId) {
      console.log("LeetBase: Solution Accepted! Submission ID:", submissionId);

      // 3. Extract Data using GraphQL
      const data = await LeetCodeDOMService.fetchSubmissionData(submissionId);

      if (data) {
        const { problem, submission } = data;
        console.log("LeetBase: Extracted Data", { problem, submission });

        // 4. TODO: Show Modal if enabled
        // 5. TODO: Open Github push flow
      } else {
        console.log("LeetBase: Failed to fetch submission details.");
      }
    }
  };

  return null; // This component is logical only for now, modal will be separate or conditionally rendered here
}
