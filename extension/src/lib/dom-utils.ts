/**
 * Waits for an element to appear in the DOM
 * @param selector - CSS selector for the element
 * @param timeout - Maximum time to wait in milliseconds (default: 30000)
 * @returns The found element or null if timeout occurs
 */
export function waitForElement(selector: string, timeout = 30000): Promise<HTMLElement | null> {
  return new Promise<HTMLElement | null>((resolve) => {
    if (document.querySelector(selector)) {
      return resolve(document.querySelector(selector) as HTMLElement);
    }

    const observer = new MutationObserver(() => {
      if (document.querySelector(selector)) {
        observer.disconnect();
        resolve(document.querySelector(selector) as HTMLElement);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    setTimeout(() => {
      observer.disconnect();
      resolve(null);
    }, timeout);
  });
}

/**
 * Extracts problem slug from the current URL pathname
 * @returns Problem slug or "unknown" if not found
 */
export function extractProblemSlug(): string {
  const match = window.location.pathname.match(/\/problems\/([^/]+)/);
  return match ? match[1] : "unknown";
}

/**
 * Formats a problem slug into a display title
 * @param slug - The problem slug (e.g., "two-sum")
 * @returns Formatted title (e.g., "Two Sum")
 */
export function formatSlugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
