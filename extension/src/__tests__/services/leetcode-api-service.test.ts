import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from "vitest";

import { LeetCodeAPIService } from "~/services/leetcode-api-service";

const toUnixSeconds = (year: number, monthIndex: number, day: number): number =>
  // noon utc so the day doesn't shift across timezones
  Math.floor(Date.UTC(year, monthIndex, day, 12, 0, 0) / 1000);

const mockCalendarResponse = (calendar: Record<number, number>) => ({
  ok: true,
  json: async () => ({
    data: {
      matchedUser: {
        userCalendar: {
          submissionCalendar: JSON.stringify(calendar),
        },
      },
    },
  }),
});

const mockGraphQLResponse = (body: unknown) => ({
  ok: true,
  json: async () => body,
});

const mockHttpError = (status: number) => ({
  ok: false,
  status,
});

describe("LeetCodeAPIService.getUserStreak", () => {
  let fetchMock: Mock;

  beforeEach(() => {
    vi.clearAllMocks();
    fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    // lock to july 4, 2026 so tests don't break when run on different dates
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.UTC(2026, 6, 4, 12, 0, 0)));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  describe("streak calculation", () => {
    it("should compute current and longest streak with a gap reset", async () => {
      // day 3 skipped, so day 4 starts over
      fetchMock.mockResolvedValue(
        mockCalendarResponse({
          [toUnixSeconds(2026, 6, 1)]: 1,
          [toUnixSeconds(2026, 6, 2)]: 2,
          [toUnixSeconds(2026, 6, 4)]: 1,
        })
      );

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toEqual({ currentStreak: 1, longestStreak: 2 });
    });

    it("should compute matching current and longest streak for fully consecutive days", async () => {
      fetchMock.mockResolvedValue(
        mockCalendarResponse({
          [toUnixSeconds(2026, 6, 2)]: 1,
          [toUnixSeconds(2026, 6, 3)]: 1,
          [toUnixSeconds(2026, 6, 4)]: 1,
        })
      );

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toEqual({ currentStreak: 3, longestStreak: 3 });
    });

    it("should keep the current streak active when the last solved day was yesterday", async () => {
      // last solve was july 3, today is july 4, so it still counts
      fetchMock.mockResolvedValue(
        mockCalendarResponse({
          [toUnixSeconds(2026, 6, 1)]: 1,
          [toUnixSeconds(2026, 6, 2)]: 1,
          [toUnixSeconds(2026, 6, 3)]: 1,
        })
      );

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toEqual({ currentStreak: 3, longestStreak: 3 });
    });

    it("should reset the current streak when the last solved day is stale", async () => {
      // last solve was days ago, so current is 0 but longest stays
      fetchMock.mockResolvedValue(
        mockCalendarResponse({
          [toUnixSeconds(2026, 5, 29)]: 1,
          [toUnixSeconds(2026, 5, 30)]: 1,
          [toUnixSeconds(2026, 6, 1)]: 1,
        })
      );

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toEqual({ currentStreak: 0, longestStreak: 3 });
    });

    it("should return zero streaks when all day counts are zero", async () => {
      fetchMock.mockResolvedValue(
        mockCalendarResponse({
          [toUnixSeconds(2026, 6, 20)]: 0,
          [toUnixSeconds(2026, 6, 21)]: 0,
        })
      );

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toEqual({ currentStreak: 0, longestStreak: 0 });
    });

    it("should return zero streaks when the calendar is valid but empty", async () => {
      fetchMock.mockResolvedValue(mockCalendarResponse({}));

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toEqual({ currentStreak: 0, longestStreak: 0 });
    });

    it("should return zero streaks when the submission calendar is missing", async () => {
      fetchMock.mockResolvedValue(
        mockGraphQLResponse({
          data: {
            matchedUser: {
              userCalendar: {},
            },
          },
        })
      );

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toEqual({ currentStreak: 0, longestStreak: 0 });
    });
  });

  describe("request contract", () => {
    it('should request streak data with credentials set to "include"', async () => {
      fetchMock.mockResolvedValue(mockCalendarResponse({}));

      await LeetCodeAPIService.getUserStreak("test-user");

      expect(fetchMock).toHaveBeenCalledTimes(1);

      const [requestUrl, requestInit] = fetchMock.mock.calls[0] as [string, RequestInit];
      expect(requestUrl).toBe("https://leetcode.com/graphql");
      expect(requestInit.method).toBe("POST");
      expect(requestInit.credentials).toBe("include");
      expect(requestInit.headers).toEqual(
        expect.objectContaining({
          "Content-Type": "application/json",
        })
      );
      expect(typeof requestInit.body).toBe("string");

      const parsedBody = JSON.parse(requestInit.body as string);
      expect(parsedBody.variables).toEqual({ username: "test-user" });
      expect(parsedBody.query).toContain("query getUserProfile($username: String!)");
      expect(parsedBody.query).toContain("submissionCalendar");
    });
  });

  describe("error resilience", () => {
    it("should return null when the submission calendar payload is malformed", async () => {
      fetchMock.mockResolvedValue(
        mockGraphQLResponse({
          data: {
            matchedUser: {
              userCalendar: {
                submissionCalendar: "{not-valid-json",
              },
            },
          },
        })
      );

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toBeNull();
    });

    it("should return null when LeetCode returns HTTP 500", async () => {
      fetchMock.mockResolvedValue(mockHttpError(500));

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toBeNull();
    });

    it("should return null when LeetCode returns HTTP 401", async () => {
      fetchMock.mockResolvedValue(mockHttpError(401));

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toBeNull();
    });

    it("should return null when LeetCode returns 200 OK with GraphQL errors", async () => {
      fetchMock.mockResolvedValue(
        mockGraphQLResponse({
          errors: [{ message: "Rate limit exceeded" }, { message: "Database timeout" }],
        })
      );

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toBeNull();
    });

    it("should return null when the network request throws an exception", async () => {
      fetchMock.mockRejectedValue(new Error("Network failure"));

      const result = await LeetCodeAPIService.getUserStreak("test-user");

      expect(result).toBeNull();
    });
  });
});
