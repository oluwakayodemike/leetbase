import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { waitForElement, extractProblemSlug, formatSlugToTitle } from "~/lib/dom-utils";

describe("dom-utils", () => {
  describe("waitForElement", () => {
    beforeEach(() => {
      document.body.innerHTML = "";
    });

    it("should resolve immediately if element already exists", async () => {
      const div = document.createElement("div");
      div.id = "test-element";
      document.body.appendChild(div);

      const result = await waitForElement("#test-element");
      expect(result).toBe(div);
    });

    it("should wait for element to appear", async () => {
      const promise = waitForElement("#delayed-element");

      // Simulate element appearing after a delay
      setTimeout(() => {
        const div = document.createElement("div");
        div.id = "delayed-element";
        document.body.appendChild(div);
      }, 100);

      const result = await promise;
      expect(result).toBeTruthy();
      expect(result?.id).toBe("delayed-element");
    });

    it("should return null if element does not appear within timeout", async () => {
      const result = await waitForElement("#non-existent", 100);
      expect(result).toBeNull();
    });

    it("should work with class selectors", async () => {
      const div = document.createElement("div");
      div.className = "test-class";
      document.body.appendChild(div);

      const result = await waitForElement(".test-class");
      expect(result).toBe(div);
    });

    it("should work with nested elements", async () => {
      const parent = document.createElement("div");
      const child = document.createElement("span");
      child.id = "nested-child";
      parent.appendChild(child);
      document.body.appendChild(parent);

      const result = await waitForElement("#nested-child");
      expect(result).toBe(child);
    });
  });

  describe("extractProblemSlug", () => {
    const originalLocation = window.location;

    beforeEach(() => {
      delete (window as any).location;
      (window as any).location = { pathname: "" };
    });

    afterEach(() => {
      (window as any).location = originalLocation;
    });

    it("should extract problem slug from valid URL", () => {
      (window as any).location.pathname = "/problems/two-sum/";
      expect(extractProblemSlug()).toBe("two-sum");
    });

    it("should extract problem slug without trailing slash", () => {
      (window as any).location.pathname = "/problems/reverse-linked-list";
      expect(extractProblemSlug()).toBe("reverse-linked-list");
    });

    it("should extract problem slug with additional path segments", () => {
      (window as any).location.pathname = "/problems/longest-substring/solutions/";
      expect(extractProblemSlug()).toBe("longest-substring");
    });

    it('should return "unknown" for invalid URL format', () => {
      (window as any).location.pathname = "/dashboard/";
      expect(extractProblemSlug()).toBe("unknown");
    });

    it('should return "unknown" for root path', () => {
      (window as any).location.pathname = "/";
      expect(extractProblemSlug()).toBe("unknown");
    });

    it('should return "unknown" when problems path is incomplete', () => {
      (window as any).location.pathname = "/problems/";
      expect(extractProblemSlug()).toBe("unknown");
    });

    it("should handle complex slug names", () => {
      (window as any).location.pathname = "/problems/design-add-and-search-words-data-structure/";
      expect(extractProblemSlug()).toBe("design-add-and-search-words-data-structure");
    });
  });

  describe("formatSlugToTitle", () => {
    it("should format simple slug to title case", () => {
      expect(formatSlugToTitle("two-sum")).toBe("Two Sum");
    });

    it("should handle multi-word slugs", () => {
      expect(formatSlugToTitle("reverse-linked-list")).toBe("Reverse Linked List");
    });

    it("should handle long slugs", () => {
      expect(formatSlugToTitle("longest-substring-without-repeating-characters")).toBe(
        "Longest Substring Without Repeating Characters"
      );
    });

    it("should handle single word slug", () => {
      expect(formatSlugToTitle("palindrome")).toBe("Palindrome");
    });

    it("should handle slug with numbers", () => {
      expect(formatSlugToTitle("3sum")).toBe("3sum");
    });

    it("should handle empty string", () => {
      expect(formatSlugToTitle("")).toBe("");
    });

    it("should preserve already capitalized letters", () => {
      expect(formatSlugToTitle("add-two-numbers-ii")).toBe("Add Two Numbers Ii");
    });

    it("should handle slug with special patterns", () => {
      expect(formatSlugToTitle("lru-cache")).toBe("Lru Cache");
    });
  });
});
