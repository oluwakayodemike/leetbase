import React, { useEffect, useState } from "react";
import { Loader } from "lucide-react";

import { Badge } from "~components/badge";
import { Spinner } from "~components/spinner";
import { CHROME_EVENTS } from "~constants/events";

interface VideoTabProps {
  problemTitle: string;
}

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
}

export const VideoTab: React.FC<VideoTabProps> = ({ problemTitle }) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTag, setActiveTag] = useState("All");

  const tags = ["All", "C++", "Java", "Python", "Optimal", "NeetCode", "JavaScript", "Explanation"];

  useEffect(() => {
    fetchVideos(activeTag);
  }, [problemTitle, activeTag]);

  const fetchVideos = async (tag: string) => {
    setLoading(true);
    setVideos([]);
    setCurrentVideo(null);

    let q = `LeetCode ${problemTitle} solution`;
    if (tag !== "All") {
      q += ` ${tag}`;
    }

    try {
      const response = await chrome.runtime.sendMessage({
        type: CHROME_EVENTS.FETCH_YOUTUBE_ID,
        query: q,
      });

      if (response && response.videos && response.videos.length > 0) {
        setVideos(response.videos);
        setCurrentVideo(response.videos[0]);
      }
    } catch (e) {
      console.error("Video fetch failed:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-layer-1 dark:bg-dark-layer-1">
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-medium text-label-1 dark:text-dark-label-1 flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className=""
              style={{ color: "#FFA116" }}
            >
              <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
              <path d="m10 15 5-3-5-3z" />
            </svg>
            Video Solutions to {problemTitle}
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide ">
          {tags.map((tag) => (
            <div
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{
                borderColor: activeTag === tag ? "#FFA116" : "",
                color: activeTag === tag ? "#FFA116" : "",
              }}
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                activeTag === tag
                  ? "border-[#FFA116] bg-transparent text-[#FFA116] shadow-sm"
                  : "border-gray-300 bg-transparent text-gray-600 dark:border-gray-600 dark:text-gray-300 hover:border-gray-400"
              }`}
            >
              {tag}
            </div>
          ))}
        </div>

        {/* Main Player */}
        <div className="w-full max-w-4xl mx-auto aspect-video rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm bg-black mb-6">
          {loading ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 dark:bg-[#282828]">
              <Loader className="w-8 h-8 mb-2 animate-spin " style={{ color: "#FFA116" }} />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Finding best solutions...
              </span>
            </div>
          ) : currentVideo ? (
            <iframe
              key={currentVideo.id}
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${currentVideo.id}?origin=https://leetcode.com`}
              title={currentVideo.title}
              className="w-full h-full"
              sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-4 text-center bg-gray-50 dark:bg-[#282828]">
              <p className="mb-2">No videos found.</p>
            </div>
          )}
        </div>

        {/* Video List */}
        {!loading && videos.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">
              More Solutions
            </h3>
            <div className="space-y-2">
              {videos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => setCurrentVideo(video)}
                  className={`flex gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                    currentVideo?.id === video.id
                      ? "bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800"
                      : "hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent"
                  }`}
                >
                  <div className="w-32 flex-shrink-0 aspect-video rounded-md overflow-hidden bg-gray-200 relative group-hover:shadow-sm transition-shadow">
                    <img src={video.thumbnail} alt="" className="w-full h-full object-cover" />
                    {currentVideo?.id === video.id && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <p className="text-sm font-medium text-label-1 dark:text-dark-label-1 line-clamp-2 leading-snug mb-1">
                      {video.title}
                    </p>
                    <p className="text-xs text-gray-500">{video.channel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
