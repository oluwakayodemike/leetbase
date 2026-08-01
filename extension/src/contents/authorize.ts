import type { PlasmoCSConfig } from "plasmo";

import { CHROME_EVENTS } from "~constants/events";

export const config: PlasmoCSConfig = {
  run_at: "document_idle",
  matches: [
    "https://leetbase.adedoyin.dev/callback*",
    "http://localhost:3000/callback*",
    "http://127.0.0.1:3000/callback*",
  ],
};

const extractCode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get("code");

  if (code) {
    chrome.runtime.sendMessage({
      code,
      type: CHROME_EVENTS.GITHUB_AUTH_CODE,
    });
  }
};

extractCode();
