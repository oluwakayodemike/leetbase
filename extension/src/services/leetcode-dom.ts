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
    // Basic extraction
    const titleElement = document.querySelector(".text-title-large");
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

    // URL & Slug
    const url = window.location.href;
    const urlParts = url.split("/problems/");
    let slug = "unknown-problem";
    if (urlParts.length > 1) {
      slug = urlParts[1].split("/")[0].split("?")[0];
    }
    const problemUrl = `https://leetcode.com/problems/${slug}/`;

    // Description Content
    const contentElement = document.querySelector('[data-track-load="description_content"]');
    const description = contentElement?.innerHTML || "";

    // Images
    const images: string[] = [];
    if (contentElement) {
      const imgElements = contentElement.querySelectorAll("img");
      imgElements.forEach((img) => images.push(img.src));
    }

    // Hints - Attempt to find them (often hidden in accordions)
    const hints: string[] = [];
    // LeetCode structure for hints is constantly changing, trying generic selector
    // often inside a div with specific text.
    // For now, we unfortunately can't reliably get hints if they are not expanded/rendered.

    // Tags
    const tags: string[] = [];

    // Similar Questions - Hard to get if not rendered/expanded

    return {
      id,
      slug,
      title,
      difficulty,
      url: problemUrl,
      description,
      images,
      hints,
      tags,
    };
  },

  extractSubmissionData: async (): Promise<Submission> => {
    // Stats logic removed as unnecessary

    // Code and Language
    // Handle Monaco Editor "view-lines"
    // Replace non-breaking spaces with regular spaces to fix "distortion"
    const lines = document.querySelectorAll(".view-lines .view-line");
    let code = "";
    lines.forEach((line) => {
      let text = line.textContent || "";
      // Replace non-breaking spaces (char code 160) with regular spaces
      text = text.replace(/\u00A0/g, " ");
      code += text + "\n";
    });

    // If Monaco not found, try generic code block (older UI or others)
    if (!code) {
      const codeBlock = document.querySelector("code");
      if (codeBlock) code = codeBlock.textContent || "";
    }

    // Trim only trailing whitespace to keep file clean
    code = code.trimEnd();

    const language =
      document.querySelector("[data-mode-id]")?.getAttribute("data-mode-id") || "text";

    return {
      problemId: "", // Fill from problem data
      language,
      code,
      status: "Accepted",
      timestamp: Date.now(),
    };
  },
};
