import type { LeetCodeProblem, Submission } from "~types/leetcode";

export const LeetCodeDOMService = {
  waitForSubmissionResult: async (): Promise<Element | null> => {
    return new Promise((resolve) => {
      let attempts = 0;
      const maxAttempts = 20; // 10 seconds (500ms * 20)

      const interval = setInterval(() => {
        const resultElement = document.querySelector('span[data-e2e-locator="submission-result"]');
        attempts++;

        if (resultElement) {
          // Check if it's finished loading (sometimes it shows "Pending..." or similar)
          const status = resultElement.textContent;
          if (status === "Accepted" || status?.includes("Error") || status === "Wrong Answer") {
            clearInterval(interval);
            resolve(resultElement);
          }
        }

        if (attempts >= maxAttempts) {
          clearInterval(interval);
          resolve(null);
        }
      }, 500);
    });
  },

  extractProblemData: async (): Promise<LeetCodeProblem> => {
    // Basic extraction - assumes Description tab is visible or accessible
    // For robust extraction, might need to fetch the description or ensure tab is active.

    // Title & ID
    // Often in format "1. Two Sum"
    const titleElement = document.querySelector(".text-title-large"); // Example selector, may need adjustment for new UI
    let fullTitle = titleElement?.textContent || document.title.split("-")[0].trim();

    // Parse ID and Title
    let id = "0";
    let title = "Unknown";
    const parts = fullTitle.split(".");
    if (parts.length > 1) {
      id = parts[0].trim();
      title = parts.slice(1).join(".").trim();
    } else {
      title = fullTitle;
    }

    // Difficulty
    const difficultyElement = document.querySelector(
      ".text-difficulty-easy, .text-difficulty-medium, .text-difficulty-hard"
    );
    const difficulty = (difficultyElement?.textContent || "Easy") as "Easy" | "Medium" | "Hard";

    // URL
    const url = window.location.href.split("/description")[0];
    const slug = url.split("/problems/")[1].replace("/", "");

    // Description Content
    const contentElement = document.querySelector('[data-track-load="description_content"]');
    const description = contentElement?.innerHTML || "";

    // Images
    const images: string[] = [];
    if (contentElement) {
      const imgElements = contentElement.querySelectorAll("img");
      imgElements.forEach((img) => images.push(img.src));
    }

    // Hints
    const hints: string[] = [];
    // Hints are usually in "div.submission-reward" or similar, but often hidden in "Show Hint" accordions.
    // We might need to select specific hint containers if available.
    // This is tricky without live DOM inspection. leaving empty for now.

    const tags: string[] = [];

    return {
      id,
      slug,
      title,
      difficulty,
      url,
      description,
      images,
      hints,
      tags,
    };
  },

  extractSubmissionData: async (): Promise<Submission> => {
    // Stats
    // Assuming we are on the submission success view
    const runtime =
      document.querySelector('span[data-e2e-locator="runtime-value"]')?.textContent || "";
    const runtimePercentile =
      document.querySelector('span[data-e2e-locator="runtime-percentile"]')?.textContent || "";
    const memory =
      document.querySelector('span[data-e2e-locator="memory-value"]')?.textContent || "";
    const memoryPercentile =
      document.querySelector('span[data-e2e-locator="memory-percentile"]')?.textContent || "";

    // Code and Language
    // Code extraction is complex because it's inside Monaco editor or a simpler view.
    // We might need to grab it from LocalStorage or the CodeMirror instance.
    // Inspiration code used `document.querySelectorAll('code.language-...')` which implies reading from the rendered view or saved state.

    // Try to get from Monaco model if possible (unlikely from extension context directly without injection)
    // Fallback: Clipboard or "Copy Code" button logic?
    // Or reading the lines from the view.

    const lines = document.querySelectorAll(".view-lines .view-line");
    let code = "";
    lines.forEach((line) => {
      code += line.textContent + "\n";
    });

    const language =
      document.querySelector("[data-mode-id]")?.getAttribute("data-mode-id") || "text"; // Fallback selector

    return {
      problemId: "", // Fill from problem data
      language,
      code, // Need better code extraction strategy
      status: "Accepted",
      stats: {
        runtime,
        runtimePercentile,
        memory,
        memoryPercentile,
      },
      timestamp: Date.now(),
    };
  },
};
