import type { PlasmoCSConfig } from "plasmo";

export const config: PlasmoCSConfig = {
  run_at: "document_idle",
  matches: ["https://github.com/*", "https://leetbase.adedoyin.dev/callback*"],
};

const extractCode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get("code");

  if (code) {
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
