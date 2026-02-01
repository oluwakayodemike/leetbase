import React, { useEffect, useState } from "react";

import { YoutubeSvg } from "./youtube";
import { Spinner } from "~components/spinner";
import { CHROME_EVENTS } from "~constants/events";

interface VideoTabProps {
  problemTitle: string;
}

interface Video {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
}

export const VideoTab: React.FC<VideoTabProps> = ({ problemTitle }) => {
  const [loading, setLoading] = useState(false);
  const [activeTag, setActiveTag] = useState("All");
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [currentProblem, setCurrentProblem] = useState(problemTitle);

  const tags = ["All", "C++", "Java", "Python", "Optimal", "NeetCode", "JavaScript", "Explanation"];

  useEffect(() => {
    const checkForProblemChange = setInterval(() => {
      const match = window.location.pathname.match(/\/problems\/([^/]+)/);
      if (match) {
        const newProblemSlug = match[1];
        const newTitle = document.title.split(" - ")[0].trim();
        
        if (newTitle && newTitle !== "LeetCode" && newTitle !== currentProblem) {
          setCurrentProblem(newTitle);
          setActiveTag("All");
        }
      }
    }, 1000);

    return () => clearInterval(checkForProblemChange);
  }, [currentProblem]);

  useEffect(() => {
    fetchVideos(activeTag);
  }, [currentProblem, activeTag]);

  const fetchVideos = async (tag: string) => {
    setLoading(true);
    setVideos([]);
    setCurrentVideo(null);

    let q = `LeetCode ${currentProblem} solution`;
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
    <div className="flex flex-col w-full h-full bg-layer-1 dark:bg-dark-layer-1 overflow-y-auto custom-scrollbar p-4">
      <div className="flex-1 pb-20 w-full max-w-[800px] mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-medium text-label-1 dark:text-dark-label-1 flex items-center gap-2">
            <YoutubeSvg />
            Video Solutions to {currentProblem}
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide flex-wrap">
          {tags.map((tag) => (
            <div
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{
                color: activeTag === tag ? "#FFA116" : "",
                borderColor: activeTag === tag ? "#FFA116" : "",
              }}
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                activeTag === tag
                  ? "border-[#FFA116] bg-transparent text-[#FFA116] shadow-sm"
                  : "border-gray-400 bg-transparent text-gray-600 dark:border-gray-600 dark:text-gray-300 hover:border-gray-400"
              }`}
            >
              {tag}
            </div>
          ))}
        </div>

        <div
          className="w-full rounded-lg overflow-hidden shadow-sm mb-6 mx-auto"
          style={{ width: "100%", maxWidth: "600px", aspectRatio: "16/9" }}
        >
          {loading ? (
            <div className="flex flex-col items-center justify-center">
              <Spinner />
              <span className="text-sm text-gray-500 dark:text-gray-400 py-1">
                Finding best solutions...
              </span>
            </div>
          ) : currentVideo ? (
            <div className="w-full h-full">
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
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-4 text-center bg-gray-50 dark:bg-[#282828]">
              <p className="mb-2">Oh sugar. No videos found.</p>
            </div>
          )}
        </div>

        {!loading && videos.length > 0 && (
          <div className="w-full max-w-[600px] h-full  mx-auto">
            <h3 className="text-sm font-semibold text-orange-500 mb-3 uppercase tracking-wide">
              More Solutions
            </h3>
            <div className="flex flex-col gap-2 items-start">
              {videos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => setCurrentVideo(video)}
                  style={{ width: "fit-content", maxWidth: "100%" }}
                  className={`flex gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                    currentVideo?.id === video.id
                      ? "bg-orange-50 dark:bg-orange-900/20"
                      : "hover:bg-gray-50 dark:hover:bg-gray-800"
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
