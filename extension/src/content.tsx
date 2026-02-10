import { useEffect, useState } from "react";
import type { PlasmoCSConfig } from "plasmo";

import { Toast } from "~components/toast";
import cssText from "data-text:~style.css";
import { DOM_EVENTS } from "~constants/events";

export const config: PlasmoCSConfig = {
  matches: ["https://leetcode.com/*"],
  css: ["font.css"],
};

export const getStyle = (): HTMLStyleElement => {
  const baseFontSize = 16;

  let updatedCssText = cssText.replaceAll(":root", ":host(csui)");
  const remRegex = /([\d.]+)rem/g;
  updatedCssText = updatedCssText.replace(remRegex, (match, remValue) => {
    const pixelsValue = parseFloat(remValue) * baseFontSize;

    return `${pixelsValue}px`;
  });

  const styleElement = document.createElement("style");
  styleElement.textContent = updatedCssText;
  return styleElement;
};

const PlasmoOverlay = () => {
  const [toastState, setToastState] = useState<{
    visible: boolean;
    message: string;
    type: "success" | "error" | "loading";
  }>({
    visible: false,
    message: "",
    type: "success",
  });

  const showToast = (message: string, type: "success" | "error" | "loading") => {
    setToastState({ visible: true, message, type });
  };

  const hideToast = () => {
    setToastState((prev) => ({ ...prev, visible: false }));
  };

  useEffect(() => {
    const handleToastEvent = (event: CustomEvent) => {
      const { message, toastType } = event.detail;
      showToast(message, toastType);
    };

    window.addEventListener(DOM_EVENTS.SHOW_TOAST, handleToastEvent as EventListener);

    return () => {
      window.removeEventListener(DOM_EVENTS.SHOW_TOAST, handleToastEvent as EventListener);
    };
  }, []);

  return (
    <div className="z-50 fixed top-4 right-4">
      <Toast
        onClose={hideToast}
        type={toastState.type}
        visible={toastState.visible}
        message={toastState.message}
      />
    </div>
  );
};

export default PlasmoOverlay;
