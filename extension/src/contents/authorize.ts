import type { PlasmoCSConfig } from "plasmo";

export const config: PlasmoCSConfig = {
  matches: ["https://github.com/*"],
  run_at: "document_idle",
};

const extractCode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get("code");

  console.log("LeetBase: Checking for GitHub auth code...", code ? "Found" : "Not found");

  if (code) {
    console.log("LeetBase: Sending auth code to background service worker");
    // Send to background
    chrome.runtime.sendMessage(
      {
        type: "GITHUB_AUTH_CODE",
        code,
      },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error("LeetBase: Failed to send message:", chrome.runtime.lastError);
        } else {
          console.log("LeetBase: Message sent successfully");
        }
      }
    );
  }
};

extractCode();
