import { describe, it, expect } from "vitest";
import { cn, getRelativeTime } from "~/lib/utils";

describe("utils", () => {
  describe("cn - class name utility", () => {
    it("should combine multiple class names", () => {
      expect(cn("foo", "bar", "baz")).toBe("foo bar baz");
    });

    it("should filter out falsy values", () => {
      expect(cn("foo", null, "bar", undefined, false, "baz")).toBe("foo bar baz");
    });

    it("should handle empty input", () => {
      expect(cn()).toBe("");
    });

    it("should handle all falsy values", () => {
      expect(cn(null, undefined, false)).toBe("");
    });

    it("should handle single class name", () => {
      expect(cn("single")).toBe("single");
    });

    it("should handle conditional classes", () => {
      const isActive = true;
      const isDisabled = false;
      expect(cn("base", isActive && "active", isDisabled && "disabled")).toBe("base active");
    });
  });

  describe("getRelativeTime", () => {
    const now = Date.now();

    it('should return "just now" for timestamps less than 60 seconds ago', () => {
      const timestamp = now - 30 * 1000; // 30 seconds ago
      expect(getRelativeTime(timestamp)).toBe("just now");
    });

    it("should return minutes for timestamps less than 1 hour ago", () => {
      const timestamp = now - 5 * 60 * 1000; // 5 minutes ago
      expect(getRelativeTime(timestamp)).toBe("5 minutes ago");
    });

    it("should return singular minute correctly", () => {
      const timestamp = now - 1 * 60 * 1000; // 1 minute ago
      expect(getRelativeTime(timestamp)).toBe("1 minute ago");
    });

    it("should return hours for timestamps less than 1 day ago", () => {
      const timestamp = now - 3 * 60 * 60 * 1000; // 3 hours ago
      expect(getRelativeTime(timestamp)).toBe("3 hours ago");
    });

    it("should return singular hour correctly", () => {
      const timestamp = now - 1 * 60 * 60 * 1000; // 1 hour ago
      expect(getRelativeTime(timestamp)).toBe("1 hour ago");
    });

    it("should return days for timestamps less than 30 days ago", () => {
      const timestamp = now - 7 * 24 * 60 * 60 * 1000; // 7 days ago
      expect(getRelativeTime(timestamp)).toBe("7 days ago");
    });

    it("should return singular day correctly", () => {
      const timestamp = now - 1 * 24 * 60 * 60 * 1000; // 1 day ago
      expect(getRelativeTime(timestamp)).toBe("1 day ago");
    });

    it("should return months for timestamps less than 12 months ago", () => {
      const timestamp = now - 3 * 30 * 24 * 60 * 60 * 1000; // ~3 months ago
      expect(getRelativeTime(timestamp)).toBe("3 months ago");
    });

    it("should return singular month correctly", () => {
      const timestamp = now - 1 * 30 * 24 * 60 * 60 * 1000; // ~1 month ago
      expect(getRelativeTime(timestamp)).toBe("1 month ago");
    });

    it("should return years for timestamps more than 12 months ago", () => {
      const timestamp = now - 2 * 365 * 24 * 60 * 60 * 1000; // ~2 years ago
      expect(getRelativeTime(timestamp)).toBe("2 years ago");
    });

    it("should return singular year correctly", () => {
      const timestamp = now - 1 * 365 * 24 * 60 * 60 * 1000; // ~1 year ago
      expect(getRelativeTime(timestamp)).toBe("1 year ago");
    });

    it("should handle edge case at 59 seconds", () => {
      const timestamp = now - 59 * 1000;
      expect(getRelativeTime(timestamp)).toBe("just now");
    });

    it("should handle edge case at 60 seconds", () => {
      const timestamp = now - 60 * 1000;
      expect(getRelativeTime(timestamp)).toBe("1 minute ago");
    });

    it("should handle future timestamps (edge case)", () => {
      const timestamp = now + 1000;
      expect(getRelativeTime(timestamp)).toBe("just now");
    });
  });
});
