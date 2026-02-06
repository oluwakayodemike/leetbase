import React from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { useStats } from "~/hooks/use-stats";
import { mockLeetCodeStats } from "../mocks/data";
import { LeetCodeAPIService } from "~/services/leetcode-api-service";

vi.mock("~/services/leetcode-api-service");

describe("useStats", () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => {
    return React.createElement(QueryClientProvider, { client: queryClient }, children);
  };

  it("should return default stats initially", () => {
    vi.spyOn(LeetCodeAPIService, "getUserStats").mockResolvedValue(mockLeetCodeStats);

    const { result } = renderHook(() => useStats(), { wrapper });

    expect(result.current.isLoading).toBe(true);
  });

  it("should fetch and return user stats", async () => {
    vi.spyOn(LeetCodeAPIService, "getUserStats").mockResolvedValue(mockLeetCodeStats);

    const { result } = renderHook(() => useStats(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.stats).toEqual({
      easy: mockLeetCodeStats.easy,
      medium: mockLeetCodeStats.medium,
      hard: mockLeetCodeStats.hard,
      solved: mockLeetCodeStats.solved,
    });
  });

  it("should return default stats on API failure", async () => {
    vi.spyOn(LeetCodeAPIService, "getUserStats").mockResolvedValue(null);

    const { result } = renderHook(() => useStats(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.stats).toEqual({
      easy: 0,
      medium: 0,
      hard: 0,
      solved: 0,
    });
  });

  it("should handle API errors gracefully", async () => {
    vi.spyOn(LeetCodeAPIService, "getUserStats").mockRejectedValue(new Error("Network error"));

    const { result } = renderHook(() => useStats(), { wrapper });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    // Should still have default stats even on error
    expect(result.current.stats).toBeDefined();
  });
});
