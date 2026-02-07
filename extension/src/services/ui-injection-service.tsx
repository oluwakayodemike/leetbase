import ReactDOM from "react-dom/client";

import { VideoTab } from "~components/video-tab";
import { extractProblemSlug, formatSlugToTitle } from "~lib/dom-utils";

export class UIInjectionService {
  /**
   * Injects the manual sync button on submission pages
   * @param syncCallback - Callback function to execute when sync button is clicked
   */
  static injectManualSyncButton(
    syncCallback: (submissionId: string) => Promise<{ skipped?: boolean; error?: string } | null>
  ): void {
    const url = window.location.href;
    const isSubmissionPage = url.includes("/submissions/");

    // Remove button if not on submission page
    if (!isSubmissionPage) {
      const existingBtn = document.querySelector(".leetbase-sync-btn");
      if (existingBtn) {
        existingBtn.remove();
      }
      return;
    }

    const submitBtn = document.querySelector('[data-e2e-locator="console-submit-button"]');
    if (!submitBtn) return;

    const topBtnsContainer = document.getElementById("ide-top-btns");

    let container = topBtnsContainer;
    if (!container) {
      container = submitBtn.closest(".flex.items-center")?.parentElement as HTMLElement;
    }

    if (container && !container.querySelector(".leetbase-sync-btn")) {
      const resultElement = document.querySelector('span[data-e2e-locator="submission-result"]');
      const isAccepted = resultElement?.textContent?.trim() === "Accepted";

      const wrapper = document.createElement("div");
      wrapper.className = "leetbase-sync-btn relative flex items-center ml-2";
      wrapper.style.display = isAccepted ? "flex" : "none";

      const btn = document.createElement("button");
      btn.style.backgroundColor = "#0ea5e9";
      btn.style.borderRadius = "6px";
      btn.style.color = "#ffffff";
      btn.style.fontWeight = "500";
      btn.style.padding = "6px 12px";
      btn.style.display = "inline-flex";
      btn.style.alignItems = "center";
      btn.style.gap = "8px";
      btn.style.border = "none";
      btn.style.cursor = "pointer";
      btn.style.transition = "all 0.2s";
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        <span style="font-size: 14px;">Sync to Github</span>
      `;

      btn.onmouseover = () => {
        btn.style.backgroundColor = "#0284c7";
      };
      btn.onmouseout = () => {
        btn.style.backgroundColor = "#0ea5e9";
      };

      btn.onclick = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        const url = window.location.href;
        const match = url.match(/\/submissions\/(?:detail\/)?(\d+)/);

        if (match && match[1]) {
          const originalContent = btn.innerHTML;
          btn.innerHTML = `<span style="display:inline-block;animation:spin 1s linear infinite;">↻</span> <span>Syncing...</span>`;
          btn.disabled = true;
          btn.style.opacity = "0.7";

          const result = await syncCallback(match[1]);

          if (result?.error) {
            btn.innerHTML = `<span>✗ Failed</span>`;
          } else if (result?.skipped) {
            btn.innerHTML = `<span>✓ Already synced</span>`;
          } else {
            btn.innerHTML = `<span>✓ Synced</span>`;
          }

          setTimeout(() => {
            btn.innerHTML = originalContent;
            btn.disabled = false;
            btn.style.opacity = "1";
          }, 2000);
        }
      };

      wrapper.appendChild(btn);
      container.appendChild(wrapper);
    }
  }

  /**
   * Shows the manual sync button
   */
  static showSyncButton(): void {
    const btn = document.querySelector(".leetbase-sync-btn") as HTMLElement;
    if (btn) {
      btn.style.display = "flex";
    }
  }

  /**
   * Hides the manual sync button
   */
  static hideSyncButton(): void {
    const btn = document.querySelector(".leetbase-sync-btn") as HTMLElement;
    if (btn) {
      btn.style.display = "none";
    }
  }

  /**
   * Injects the video solutions tab into LeetCode's UI
   * @param showVideoSolutions - Whether to show or hide the video tab
   */
  static injectVideoTab(showVideoSolutions: boolean): void {
    if (!showVideoSolutions) {
      const existingTab = document.querySelector(".leetbase-video-tab");
      const existingOverlay = document.getElementById("leetbase-video-overlay");
      if (existingTab) existingTab.remove();
      if (existingOverlay) existingOverlay.remove();
      return;
    }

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
           <div class="relative text-[14px] leading-[normal] p-[1px] text-sd-blue-500 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
           </div>
           <div class="font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap" style="line-height: 1;">Video Solutions</div>
        </div>
      `;
      tabBtn.innerHTML = "";
      tabBtn.appendChild(tabContent);
      tabBtn.setAttribute("data-label", "Video Solutions");
    }

    UIInjectionService.setupVideoOverlay(tabContainer);
  }

  /**
   * Sets up the video overlay for displaying video solutions
   * @param tabContainer - The tab container element
   */
  private static setupVideoOverlay(tabContainer: Element): void {
    let tabSet = document
      .querySelector("#description_tabbar_outer")
      ?.closest(".flexlayout__tabset") as HTMLElement;

    if (!tabSet && tabContainer) {
      tabSet = tabContainer.closest(".flexlayout__tabset") as HTMLElement;
    }

    if (!tabSet) return;

    let overlay = document.getElementById("leetbase-video-overlay");

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "leetbase-video-overlay";
      document.body.appendChild(overlay);

      const updatePosition = () => {
        if (!overlay || !tabSet) return;

        const rect = tabSet.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(tabSet);

        overlay.style.backgroundColor = computedStyle.backgroundColor || "#ffffff";
        overlay.style.color = computedStyle.color || "#000000";
        overlay.style.position = "fixed";
        overlay.style.top = `${rect.top + 36}px`;
        overlay.style.left = `${rect.left}px`;
        overlay.style.width = `${rect.width}px`;
        overlay.style.height = `${rect.height - 36}px`;

        /**
         * Z-Index note:
         *
         * This overlay has a z-index of 1 to ensure the problem model on Leetcode can appear abovve it.
         */
        overlay.style.zIndex = "1";
        overlay.style.display = overlay.style.display || "none";
        overlay.style.overflowY = "auto";
        overlay.style.overflowX = "hidden";
        overlay.style.borderRadius = "0 0 8px 8px";
      };

      window.addEventListener("resize", updatePosition);
      window.addEventListener("scroll", updatePosition, true);

      (overlay as any)._updatePosition = updatePosition;
      updatePosition();
    } else {
      if ((overlay as any)._updatePosition) {
        (overlay as any)._updatePosition();
      }
    }

    const problemSlug = extractProblemSlug();
    const currentTitle = document.title.split("-")[0].trim();
    const renderedSlug = overlay.getAttribute("data-problem-slug");

    if ((renderedSlug !== problemSlug && problemSlug !== "unknown") || !overlay.hasChildNodes()) {
      overlay.setAttribute("data-problem-slug", problemSlug);

      let displayTitle = currentTitle;
      if (displayTitle === "LeetCode" || !displayTitle || displayTitle === "Problem") {
        displayTitle = formatSlugToTitle(problemSlug);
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
  }
}
