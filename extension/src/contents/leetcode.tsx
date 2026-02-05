import { useEffect, useRef } from "react";
import type { PlasmoCSConfig } from "plasmo";

import { waitForElement } from "~lib/dom-utils";
import { CHROME_EVENTS } from "~constants/events";
import { useSettings } from "~hooks/use-settings";
import { STORAGE_KEYS } from "~constants/storage";
import { LeetCodeDOMService } from "~services/leetcode-dom";
import { UIInjectionService } from "~services/ui-injection-service";

export const config: PlasmoCSConfig = {
  matches: ["https://leetcode.com/*"],
  run_at: "document_idle",
};

export default function LeetCodeListener() {
  const { settings, isLoading } = useSettings();
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    const handleGlobalInteraction = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      const videoTab = target.closest(".leetbase-video-tab");
      const clickedTab = target.closest(".flexlayout__tab_button");

      if (videoTab) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        const overlay = document.getElementById("leetbase-video-overlay");
        if (overlay) {
          overlay.style.display = "block";
          if ((overlay as any)._updatePosition) {
            (overlay as any)._updatePosition();
          }
        }

        videoTab.classList.remove("flexlayout__tab_button--unselected");
        videoTab.classList.add("flexlayout__tab_button--selected");

        const container = videoTab.closest(".flexlayout__tabset_tabbar_inner_tab_container");
        if (container) {
          container.querySelectorAll(".flexlayout__tab_button").forEach((t) => {
            if (t !== videoTab) {
              t.classList.remove("flexlayout__tab_button--selected");
              t.classList.add("flexlayout__tab_button--unselected");
            }
          });
        }
      } else if (clickedTab) {
        const overlay = document.getElementById("leetbase-video-overlay");
        if (overlay) overlay.style.display = "none";

        const myTab = document.querySelector(".leetbase-video-tab");
        if (myTab) {
          myTab.classList.remove("flexlayout__tab_button--selected");
          myTab.classList.add("flexlayout__tab_button--unselected");
        }
      }
    };

    document.addEventListener("mousedown", handleGlobalInteraction, true);

    const handleStorageChange = (changes: any, areaName: string) => {
      if (areaName === "local" && changes[STORAGE_KEYS.SETTINGS]) {
        injectVideoTab();
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    const init = async () => {
      const observer = new MutationObserver((mutations) => {
        injectManualSyncButton();
        injectVideoTab();

        const submitBtn = document.querySelector(
          'button[data-e2e-locator="console-submit-button"]'
        );
        if (submitBtn && !submitBtn.getAttribute("data-leetbase-listening")) {
          submitBtn.addEventListener("click", handleSubmit);
          submitBtn.setAttribute("data-leetbase-listening", "true");
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      injectManualSyncButton();
      injectVideoTab();

      const submitBtn = document.querySelector('button[data-e2e-locator="console-submit-button"]');
      if (submitBtn && !submitBtn.getAttribute("data-leetbase-listening")) {
        submitBtn.addEventListener("click", handleSubmit);
        submitBtn.setAttribute("data-leetbase-listening", "true");
      }
    };

    init();

    return () => {
      document.removeEventListener("mousedown", handleGlobalInteraction, true);
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, [isLoading, settings]);

  const handleSubmit = async () => {
    UIInjectionService.hideSyncButton();

    const submissionResultSelector = 'span[data-e2e-locator="submission-result"]';
    const resultElement = await waitForElement(submissionResultSelector);

    // Only sync if submission was accepted (not Wrong Answer, Time Limit Exceeded, etc.)
    if (resultElement && resultElement.textContent?.trim() === "Accepted") {
      const submissionId = await LeetCodeDOMService.waitForSubmissionResult();
      if (submissionId) {
        await syncSubmission(submissionId);
      }
    }
  };

  const syncSubmission = async (submissionId: string) => {
    const data = await LeetCodeDOMService.fetchSubmissionData(submissionId);

    if (data) {
      const { problem, submission } = data;

      try {
        await chrome.runtime.sendMessage({
          type: CHROME_EVENTS.SUBMIT_TO_GITHUB,
          payload: { problem, submission },
        });
      } catch (e) {
        console.error("LeetBase: Sync failed", e);
      }
    }
  };

  const injectManualSyncButton = () => {
    UIInjectionService.injectManualSyncButton(syncSubmission);
  };

  const injectVideoTab = async () => {
    if (isLoading) {
      return;
    }

    const showVideoSolutions = settings?.showVideoSolutions ?? true;
    UIInjectionService.injectVideoTab(showVideoSolutions);
  };
}
