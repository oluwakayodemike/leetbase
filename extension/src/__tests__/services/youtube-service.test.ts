import { describe, it, expect, vi, beforeEach } from "vitest";

import { YouTubeService } from "~/services/youtube-service";

describe("YouTubeService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
  });

  describe("fetchVideos", () => {
    it("should return empty array on fetch failure", async () => {
      (global.fetch as any).mockRejectedValue(new Error("Network error"));

      const result = await YouTubeService.fetchVideos("leetcode two sum");

      expect(result).toEqual([]);
    });

    it("should return empty array when ytInitialData is not found", async () => {
      (global.fetch as any).mockResolvedValue({
        text: async () => "<html><body>No data here</body></html>",
      });

      const result = await YouTubeService.fetchVideos("test query");

      expect(result).toEqual([]);
    });

    it("should parse YouTube response and extract video data", async () => {
      const mockYTData = {
        contents: {
          twoColumnSearchResultsRenderer: {
            primaryContents: {
              sectionListRenderer: {
                contents: [
                  {
                    itemSectionRenderer: {
                      contents: [
                        {
                          videoRenderer: {
                            videoId: "abc123",
                            title: {
                              runs: [{ text: "Two Sum - LeetCode" }],
                            },
                            thumbnail: {
                              thumbnails: [{ url: "https://i.ytimg.com/vi/abc123/default.jpg" }],
                            },
                            ownerText: {
                              runs: [{ text: "NeetCode" }],
                            },
                          },
                        },
                        {
                          videoRenderer: {
                            videoId: "def456",
                            title: {
                              runs: [{ text: "Two Sum Solution" }],
                            },
                            thumbnail: {
                              thumbnails: [{ url: "https://i.ytimg.com/vi/def456/default.jpg" }],
                            },
                            ownerText: {
                              runs: [{ text: "Tech Channel" }],
                            },
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          },
        },
      };

      const htmlContent = `<html><body><script>var ytInitialData = ${JSON.stringify(mockYTData)};</script></body></html>`;

      (global.fetch as any).mockResolvedValue({
        text: async () => htmlContent,
      });

      const result = await YouTubeService.fetchVideos("two sum");

      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({
        id: "abc123",
        title: "Two Sum - LeetCode",
        thumbnail: "https://i.ytimg.com/vi/abc123/default.jpg",
        channel: "NeetCode",
      });
      expect(result[1]).toEqual({
        id: "def456",
        title: "Two Sum Solution",
        thumbnail: "https://i.ytimg.com/vi/def456/default.jpg",
        channel: "Tech Channel",
      });
    });

    it("should use default values when video data is incomplete", async () => {
      const mockYTData = {
        contents: {
          twoColumnSearchResultsRenderer: {
            primaryContents: {
              sectionListRenderer: {
                contents: [
                  {
                    itemSectionRenderer: {
                      contents: [
                        {
                          videoRenderer: {
                            videoId: "xyz789",
                            // Missing title, thumbnail, and ownerText
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          },
        },
      };

      const htmlContent = `<html><body><script>var ytInitialData = ${JSON.stringify(mockYTData)};</script></body></html>`;

      (global.fetch as any).mockResolvedValue({
        text: async () => htmlContent,
      });

      const result = await YouTubeService.fetchVideos("test");

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        id: "xyz789",
        title: "Video Solution",
        thumbnail: "https://i.ytimg.com/vi/xyz789/mqdefault.jpg",
        channel: "Channel",
      });
    });

    it("should filter out items without videoRenderer", async () => {
      const mockYTData = {
        contents: {
          twoColumnSearchResultsRenderer: {
            primaryContents: {
              sectionListRenderer: {
                contents: [
                  {
                    itemSectionRenderer: {
                      contents: [
                        {
                          videoRenderer: {
                            videoId: "valid123",
                            title: { runs: [{ text: "Valid Video" }] },
                          },
                        },
                        {
                          channelRenderer: {
                            // Not a video
                            channelId: "channel123",
                          },
                        },
                        {
                          // Missing videoRenderer entirely
                        },
                      ],
                    },
                  },
                ],
              },
            },
          },
        },
      };

      const htmlContent = `<html><body><script>var ytInitialData = ${JSON.stringify(mockYTData)};</script></body></html>`;

      (global.fetch as any).mockResolvedValue({
        text: async () => htmlContent,
      });

      const result = await YouTubeService.fetchVideos("test");

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("valid123");
    });

    it("should limit results to 10 videos", async () => {
      const videos = Array.from({ length: 15 }, (_, i) => ({
        videoRenderer: {
          videoId: `video${i}`,
          title: { runs: [{ text: `Video ${i}` }] },
        },
      }));

      const mockYTData = {
        contents: {
          twoColumnSearchResultsRenderer: {
            primaryContents: {
              sectionListRenderer: {
                contents: [
                  {
                    itemSectionRenderer: {
                      contents: videos,
                    },
                  },
                ],
              },
            },
          },
        },
      };

      const htmlContent = `<html><body><script>var ytInitialData = ${JSON.stringify(mockYTData)};</script></body></html>`;

      (global.fetch as any).mockResolvedValue({
        text: async () => htmlContent,
      });

      const result = await YouTubeService.fetchVideos("test");

      expect(result).toHaveLength(10);
    });

    it("should return empty array when sections is not an array", async () => {
      const mockYTData = {
        contents: {
          twoColumnSearchResultsRenderer: {
            primaryContents: {
              sectionListRenderer: {
                contents: "not an array",
              },
            },
          },
        },
      };

      const htmlContent = `<html><body><script>var ytInitialData = ${JSON.stringify(mockYTData)};</script></body></html>`;

      (global.fetch as any).mockResolvedValue({
        text: async () => htmlContent,
      });

      const result = await YouTubeService.fetchVideos("test");

      expect(result).toEqual([]);
    });

    it("should handle malformed JSON gracefully", async () => {
      const htmlContent = `<html><body><script>var ytInitialData = {invalid json};</script></body></html>`;

      (global.fetch as any).mockResolvedValue({
        text: async () => htmlContent,
      });

      const result = await YouTubeService.fetchVideos("test");

      expect(result).toEqual([]);
    });

    it("should encode search query in URL", async () => {
      (global.fetch as any).mockResolvedValue({
        text: async () => "<html></html>",
      });

      await YouTubeService.fetchVideos("test query with spaces");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("test%20query%20with%20spaces")
      );
    });
  });
});
