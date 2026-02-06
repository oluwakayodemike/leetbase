import type { Video, YouTubeItemSectionContent } from "~types/youtube";

export class YouTubeService {
  /**
   * Fetches YouTube video results for a given search query
   * @param query - The search query
   * @returns Array of video results with id, title, thumbnail, and channel
   */
  static async fetchVideos(query: string): Promise<Video[]> {
    try {
      const res = await fetch(
        `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
      );
      const text = await res.text();

      const match = text.match(/ytInitialData\s*=\s*({[\s\S]*?});/);
      if (!match || !match[1]) return [];

      const data = JSON.parse(match[1]);

      const sections =
        data.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer
          ?.contents;

      if (!Array.isArray(sections)) return [];

      let results: Video[] = [];

      for (const section of sections) {
        if (section.itemSectionRenderer?.contents) {
          const items = section.itemSectionRenderer.contents;

          const validVideos = items
            .filter(
              (item: YouTubeItemSectionContent) => item.videoRenderer && item.videoRenderer.videoId
            )
            .map((item: YouTubeItemSectionContent) => {
              const v = item.videoRenderer!;
              return {
                id: v.videoId,
                title: v.title?.runs?.[0]?.text || "Video Solution",
                thumbnail:
                  v.thumbnail?.thumbnails?.[0]?.url ||
                  `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`,
                channel: v.ownerText?.runs?.[0]?.text || "Channel",
              };
            });

          if (validVideos.length > 0) {
            results = validVideos;
            break;
          }
        }
      }

      return results.slice(0, 10);
    } catch (error) {
      return [];
    }
  }
}
