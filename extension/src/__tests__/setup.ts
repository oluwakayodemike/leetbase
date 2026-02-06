import "@testing-library/jest-dom";
import { beforeAll, vi } from "vitest";

// Mock Chrome APIs
beforeAll(() => {
  global.chrome = {
    runtime: {
      sendMessage: vi.fn(),
      onMessage: {
        addListener: vi.fn(),
        removeListener: vi.fn(),
      },
      getURL: vi.fn((path: string) => `chrome-extension://test/${path}`),
    },
    storage: {
      local: {
        get: vi.fn(),
        set: vi.fn(),
        remove: vi.fn(),
        clear: vi.fn(),
      },
      sync: {
        get: vi.fn(),
        set: vi.fn(),
        remove: vi.fn(),
        clear: vi.fn(),
      },
    },
    tabs: {
      update: vi.fn(),
      create: vi.fn(),
      query: vi.fn(),
    },
    webNavigation: {
      onHistoryStateUpdated: {
        addListener: vi.fn(),
        removeListener: vi.fn(),
      },
    },
  } as any;

  // Mock window.matchMedia
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  // Mock fetch
  global.fetch = vi.fn();
});
