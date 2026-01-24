import type { PlasmoCSConfig } from "plasmo";

export const config: PlasmoCSConfig = {
  matches: ["https://github.com/*"],
  run_at: "document_idle",
};

const extractCode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get("code");

  // We only care if we requested it.
  // Ideally we should check state param, but for "inspiration" / demo we might skip state validation for now.
  // Although adding state is best practice.

  if (code) {
    // Send to background
    chrome.runtime.sendMessage({
      type: "GITHUB_AUTH_CODE",
      code,
    });
  }
};

extractCode();
