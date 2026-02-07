import { useEffect, useRef } from "react";
import type { PlasmoCSConfig } from "plasmo";

import { waitForElement } from "~lib/dom-utils";
import { STORAGE_KEYS } from "~constants/storage";
import { useSettings } from "~hooks/use-settings";
import { LeetCodeDOMService } from "~services/leetcode-dom";
import { CHROME_EVENTS, DOM_EVENTS } from "~constants/events";
import { UIInjectionService } from "~services/ui-injection-service";

export const config: PlasmoCSConfig = {
  matches: ["https://leetcode.com/*"],
  run_at: "document_idle",
};

export default function LeetCodeListener() {
  const { settings, isLoading } = useSettings();
  const settingsRef = useRef(settings);
  const attachedButtons = useRef(new WeakSet<Element>());
  const isSyncing = useRef(false);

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
        if (submitBtn && !attachedButtons.current.has(submitBtn)) {
          submitBtn.addEventListener("click", handleSubmit);
          attachedButtons.current.add(submitBtn);
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      injectManualSyncButton();
      injectVideoTab();

      const submitBtn = document.querySelector('button[data-e2e-locator="console-submit-button"]');
      if (submitBtn && !attachedButtons.current.has(submitBtn)) {
        submitBtn.addEventListener("click", handleSubmit);
        attachedButtons.current.add(submitBtn);
      }
    };

    init();

    return () => {
      document.removeEventListener("mousedown", handleGlobalInteraction, true);
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, [isLoading, settings]);

  const handleSubmit = async () => {
    if (isSyncing.current) {
      return;
    }

    isSyncing.current = true;
    UIInjectionService.hideSyncButton();

    const submissionResultSelector = 'span[data-e2e-locator="submission-result"]';
    const resultElement = await waitForElement(submissionResultSelector);

    if (resultElement && resultElement.textContent?.trim() === "Accepted") {
      UIInjectionService.showSyncButton();
      const submissionId = await LeetCodeDOMService.waitForSubmissionResult();
      if (submissionId) {
        window.dispatchEvent(
          new CustomEvent(DOM_EVENTS.SHOW_TOAST, {
            detail: { message: "Syncing to GitHub...", toastType: "loading" },
          })
        );

        await syncSubmission(submissionId, false);
      }
    }

    isSyncing.current = false;
  };

  const syncSubmission = async (
    submissionId: string,
    fromManualButton = false
  ): Promise<{ skipped?: boolean; error?: string } | null> => {
    const data = await LeetCodeDOMService.fetchSubmissionData(submissionId);

    if (data) {
      const { problem, submission } = data;

      try {
        const urlParams = new URLSearchParams(window.location.search);
        const isDailyChallenge = urlParams.get("envType") === "daily-question";

        const response = await chrome.runtime.sendMessage({
          type: CHROME_EVENTS.SUBMIT_TO_GITHUB,
          payload: { problem, submission, isDailyChallenge },
        });

        let result: { skipped?: boolean; error?: string } | null = null;
        let toastMessage = "";
        let toastType: "success" | "error" = "success";

        if (response?.error) {
          result = { error: response.error };
          toastMessage = `Sync failed: ${response.error}`;
          toastType = "error";
        } else if (response?.skipped) {
          result = { skipped: true };
          toastMessage = "Problem already synced!";
          toastType = "success";
        } else {
          result = { skipped: false };
          toastMessage = "Synced to GitHub!";
          toastType = "success";
        }

        /*
          We should only show toast if not triggered from manual button
        */
        if (!fromManualButton && toastMessage) {
          window.dispatchEvent(
            new CustomEvent(DOM_EVENTS.SHOW_TOAST, {
              detail: { message: toastMessage, toastType },
            })
          );
        }

        return result;
      } catch (e) {
        if (!fromManualButton) {
          window.dispatchEvent(
            new CustomEvent(DOM_EVENTS.SHOW_TOAST, {
              detail: { message: "An error occurred while syncing.", toastType: "error" },
            })
          );
        }

        return { error: "An error occurred while syncing." };
      }
    }

    return null;
  };

  const injectManualSyncButton = () => {
    UIInjectionService.injectManualSyncButton((submissionId) => syncSubmission(submissionId, true));
  };

  const injectVideoTab = async () => {
    if (isLoading) {
      return;
    }

    const showVideoSolutions = settings?.showVideoSolutions ?? true;
    UIInjectionService.injectVideoTab(showVideoSolutions);
  };
}
