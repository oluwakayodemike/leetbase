import { useEffect } from "react";
import ReactDOM from "react-dom/client";
import type { PlasmoCSConfig } from "plasmo";

import { VideoTab } from "~components/video-tab";
import { CHROME_EVENTS } from "~constants/events";
import { LeetCodeDOMService } from "~services/leetcode-dom";

export const config: PlasmoCSConfig = {
  matches: ["https://leetcode.com/*"],
  run_at: "document_idle",
};

export default function LeetCodeListener() {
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
          // Update position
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
    };
  }, []);

  const handleSubmit = async () => {
    const submissionId = await LeetCodeDOMService.waitForSubmissionResult();

    if (submissionId) {
      await syncSubmission(submissionId);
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
    } else {
      console.log("LeetBase: Failed to fetch submission details.");
    }
  };

  const injectManualSyncButton = () => {
    const submitBtn = document.querySelector('[data-e2e-locator="console-submit-button"]');
    if (!submitBtn) return;

    const topBtnsContainer = document.getElementById("ide-top-btns");

    let container = topBtnsContainer;
    if (!container) {
      container = submitBtn.closest(".flex.items-center")?.parentElement as HTMLElement;
    }

    if (container && !container.querySelector(".leetbase-sync-btn")) {
      const wrapper = document.createElement("div");
      wrapper.className = "leetbase-sync-btn relative flex items-center ml-2";

      const btn = document.createElement("button");
      btn.className =
        "font-medium items-center whitespace-nowrap focus:outline-none inline-flex rounded px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white gap-2 transition-colors";
      btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          <span class="text-sm">Sync</span>
        `;

      btn.onclick = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        const url = window.location.href;
        const match = url.match(/\/submissions\/(?:detail\/)?(\d+)/);

        if (match && match[1]) {
          const originalContent = btn.innerHTML;
          btn.innerHTML = `<span class="animate-spin">↻</span> Syncing...`;
          btn.disabled = true;

          await syncSubmission(match[1]);

          btn.innerHTML = `✓ Synced`;
          setTimeout(() => {
            btn.innerHTML = originalContent;
            btn.disabled = false;
          }, 2000);
        } else {
          const originalContent = btn.innerHTML;
          btn.innerHTML = "Latest?";
          setTimeout(() => (btn.innerHTML = originalContent), 1500);
          console.warn("LeetBase: No submission ID found in URL to sync.");
        }
      };

      wrapper.appendChild(btn);
      container.appendChild(wrapper);
    }
  };

  const injectVideoTab = () => {
    const tabContainer = document.querySelector(
      "#description_tabbar_outer .flexlayout__tabset_tabbar_inner_tab_container"
    );

    if (!tabContainer) return;

    let tabBtn = tabContainer.querySelector(".leetbase-video-tab") as HTMLElement;

    if (!tabBtn) {
      tabBtn = document.createElement("div");
      tabBtn.className =
        "leetbase-video-tab flexlayout__tab_button flexlayout__tab_button_top flexlayout__tab_button--unselected";
      tabBtn.style.textAlign = "center";

      tabContainer.appendChild(tabBtn);
    }

    if (tabBtn.getAttribute("data-label") !== "Video Solutions") {
      const tabContent = document.createElement("div");
      tabContent.className = "flexlayout__tab_button_content";
      tabContent.innerHTML = `
          <div class="relative flex items-center gap-2 overflow-hidden text-sm capitalize" style="max-width: 150px; cursor: pointer; padding: 0 12px; height: 100%;">
             <div class="relative text-[14px] leading-[normal] p-[1px] text-orange-500 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
             </div>
             <div class="font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap" style="line-height: 1;">Video Solutions</div>
          </div>
        `;
      tabBtn.innerHTML = "";
      tabBtn.appendChild(tabContent);
      tabBtn.setAttribute("data-label", "Video Solutions");
    }

    /**
     * OVERLAY LOGIC
     *
     * For some weird reasons, maybe not weird but Leetcode's flexlayout prevents vertical scroll.
     *
     * So we need to force an overlay at body level to bypass this limitation.
     *
     * We need to find the tabset container to position our overlay correctly.
     *
     *
     */
    let tabSet = document
      .querySelector("#description_tabbar_outer")
      ?.closest(".flexlayout__tabset") as HTMLElement;

    if (!tabSet && tabContainer) {
      tabSet = tabContainer.closest(".flexlayout__tabset") as HTMLElement;
    }

    if (!tabSet) return;

    // Create overlay at body level, not inside flexlayout
    let overlay = document.getElementById("leetbase-video-overlay");

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "leetbase-video-overlay";

      document.body.appendChild(overlay);

      /**
       * Utility function to update position and styles from Tabset
       *
       */
      const updatePosition = () => {
        if (!overlay || !tabSet) return;

        const rect = tabSet.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(tabSet);

        /**
         * We then copy some styles from tabSet to overlay
         *
         * This will help make the UI look like it's part of the tabset from Leetcode
         *
         * And also help with handling dark mode and light respectively. I don't to do much
         *
         * styles on my end here. Good stuff
         */
        overlay.style.backgroundColor = computedStyle.backgroundColor || "#ffffff";
        overlay.style.color = computedStyle.color || "#000000";

        overlay.style.position = "fixed";
        overlay.style.top = `${rect.top + 36}px`;
        overlay.style.left = `${rect.left}px`;
        overlay.style.width = `${rect.width}px`;
        overlay.style.height = `${rect.height - 36}px`;
        overlay.style.zIndex = "1000";
        overlay.style.display = overlay.style.display || "none";
        overlay.style.overflowY = "auto";
        overlay.style.overflowX = "hidden";
        overlay.style.borderRadius = "0 0 8px 8px";
      };

      /**
       * Finally, we update this on window resize and scroll
       *
       * Leetcode's Tabset content resizes.
       *
       * This will make the overlay resize if the user adjusts the Tab content.
       */
      window.addEventListener("resize", updatePosition);
      window.addEventListener("scroll", updatePosition, true);

      // Store update function
      (overlay as any)._updatePosition = updatePosition;

      // Initial style setup
      updatePosition();
    } else {
      // Update existing overlay position
      if ((overlay as any)._updatePosition) {
        (overlay as any)._updatePosition();
      }
    }

    const match = window.location.pathname.match(/\/problems\/([^/]+)/);
    const problemSlug = match ? match[1] : "unknown";
    const currentTitle = document.title.split("-")[0].trim();
    const renderedSlug = overlay.getAttribute("data-problem-slug");

    if ((renderedSlug !== problemSlug && problemSlug !== "unknown") || !overlay.hasChildNodes()) {
      overlay.setAttribute("data-problem-slug", problemSlug);

      let displayTitle = currentTitle;
      if (displayTitle === "LeetCode" || !displayTitle || displayTitle === "Problem") {
        displayTitle = problemSlug
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ");
      }

      let reactContainer = overlay.querySelector(".react-root");
      if (!reactContainer) {
        reactContainer = document.createElement("div");
        reactContainer.className = "react-root";
        (reactContainer as HTMLElement).style.width = "100%";
        (reactContainer as HTMLElement).style.height = "100%";
        overlay.appendChild(reactContainer);
      }

      const root = (overlay as any)._reactRoot || ReactDOM.createRoot(reactContainer as Element);
      (overlay as any)._reactRoot = root;

      root.render(<VideoTab problemTitle={displayTitle} />);
    }
  };
}
