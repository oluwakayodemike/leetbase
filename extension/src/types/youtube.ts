export interface Video {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
}

export interface YouTubeVideoRenderer {
  videoId: string;
  title?: {
    runs?: Array<{ text?: string }>;
  };
  thumbnail?: {
    thumbnails?: Array<{ url?: string }>;
  };
  ownerText?: {
    runs?: Array<{ text?: string }>;
  };
}

export interface YouTubeItemSectionContent {
  videoRenderer?: YouTubeVideoRenderer;
}
