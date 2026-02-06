import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAuth } from "~/hooks/use-auth";
import { mockUserStorage } from "../mocks/data";

const { mockSetUserData, mockRemove, MockStorage } = vi.hoisted(() => {
  const mockSetUserData = vi.fn();
  const mockRemove = vi.fn();
  
  class MockStorage {
    constructor() {}
    remove = mockRemove;
    get = vi.fn();
    set = vi.fn();
  }
  
  return { mockSetUserData, mockRemove, MockStorage };
});

vi.mock("@plasmohq/storage", () => ({
  Storage: MockStorage,
}));

vi.mock("@plasmohq/storage/hook", () => ({
  useStorage: vi.fn(() => [mockUserStorage, mockSetUserData]),
}));

describe("useAuth", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return authenticated state when user data exists", () => {
    const { result } = renderHook(() => useAuth());

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toBe(mockUserStorage.username);
    expect(result.current.token).toBe(mockUserStorage.token);
  });

  it("should provide logout function", () => {
    const { result } = renderHook(() => useAuth());

    expect(typeof result.current.logout).toBe("function");
  });

  it("should clear user data on logout", async () => {
    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.logout();
    });

    expect(mockRemove).toHaveBeenCalled();
  });
});
