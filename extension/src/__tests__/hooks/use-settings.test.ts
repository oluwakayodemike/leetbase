import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useSettings } from "~/hooks/use-settings";
import { DEFAULT_SETTINGS } from "~/types/storage";
import { mockSettingsStorage } from "../mocks/data";

const { mockSetSettings, mockGet, MockStorage } = vi.hoisted(() => {
  const mockSetSettings = vi.fn();
  const mockGet = vi.fn();
  
  class MockStorage {
    constructor() {}
    get = mockGet;
    set = vi.fn();
  }
  
  return { mockSetSettings, mockGet, MockStorage };
});

vi.mock("@plasmohq/storage", () => ({
  Storage: MockStorage,
}));

vi.mock("@plasmohq/storage/hook", () => ({
  useStorage: vi.fn((config, defaultValue) => [defaultValue, mockSetSettings]),
}));

describe("useSettings", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGet.mockResolvedValue(null);
  });

  it("should initialize with default settings", async () => {
    mockGet.mockResolvedValue(null);

    const { result } = renderHook(() => useSettings());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it("should load settings from storage", async () => {
    mockGet.mockResolvedValue(mockSettingsStorage);

    const { result } = renderHook(() => useSettings());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it("should provide updateSettings function", async () => {
    const { result } = renderHook(() => useSettings());

    expect(typeof result.current.updateSettings).toBe("function");

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it("should provide updateSetting function", async () => {
    const { result } = renderHook(() => useSettings());

    expect(typeof result.current.updateSetting).toBe("function");

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });
});
