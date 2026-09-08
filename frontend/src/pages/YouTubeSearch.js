import { useEffect, useState } from "react";
import Layout from "./Layout";

export default function YouTubeSearch() {

   useEffect(() => {
              document.title = "Y Subdomain  ";
    }, []);
  
  const [query, setQuery] = useState("");
  const [maxResults, setMaxResults] = useState(5);
    const [showMedia, setShowMedia] = useState(false);

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [publishedAfter, setPublishedAfter] = useState("");
const [publishedBefore, setPublishedBefore] = useState("");

  const [copied, setCopied] = useState(null);

  // Put your API key in .env:
  // VITE_YOUTUBE_API_KEY=YOUR_API_KEY
  const API_KEY = "AIzaSyBZZlTXtekfQI80GLxDrh20rIsUvxrCDGY";

  // Convert YouTube ISO duration to HH:MM:SS / MM:SS
  const formatDuration = (duration) => {
    const match = duration.match(
      /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/
    );

    if (!match) return "00:00";

    const hours = Number(match[1] || 0);
    const minutes = Number(match[2] || 0);
    const seconds = Number(match[3] || 0);

    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");

    if (hours > 0) {
      return `${String(hours).padStart(2, "0")}:${mm}:${ss}`;
    }

    return `${mm}:${ss}`;
  };

  const searchYouTube = async () => {
    if (!query.trim()) {
      setError("Please enter a search query.");
      return;
    }

    if (!API_KEY) {
      setError(
        "YouTube API key is missing. Add VITE_YOUTUBE_API_KEY to your .env file."
      );
      return;
    }

    setLoading(true);
    setError("");
    setVideos([]);

    try {
      // ==========================================
      // 1. SEARCH YOUTUBE
      // ==========================================

      const searchParams = new URLSearchParams({
  part: "snippet",
  q: query.trim(),
  type: "video",
  maxResults: String(
    Math.min(Math.max(Number(maxResults) || 5, 1), 50)
  ),
  key: API_KEY,
});

// YouTube API expects RFC 3339 timestamps
if (publishedAfter) {
  searchParams.set(
    "publishedAfter",
    new Date(`${publishedAfter}T00:00:00Z`).toISOString()
  );
}

if (publishedBefore) {
  searchParams.set(
    "publishedBefore",
    new Date(`${publishedBefore}T23:59:59Z`).toISOString()
  );
}

      const searchResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/search?${searchParams}`
      );

      const searchData = await searchResponse.json();

      if (!searchResponse.ok) {
        throw new Error(
          searchData?.error?.message ||
            "YouTube search failed."
        );
      }

      const items = searchData.items || [];

      if (!items.length) {
        setVideos([]);
        setLoading(false);
        return;
      }

      // Get video IDs
      const videoIds = items
        .map((item) => item.id?.videoId)
        .filter(Boolean);

      // ==========================================
      // 2. GET VIDEO DETAILS / DURATION
      // ==========================================

      const searchParams = new URLSearchParams({
  part: "snippet",
  q: query.trim(),
  type: "video",
  maxResults: String(
    Math.min(Math.max(Number(maxResults) || 5, 1), 50)
  ),
  key: API_KEY,
});

if (publishedAfter) {
  searchParams.set(
    "publishedAfter",
    new Date(`${publishedAfter}T00:00:00Z`).toISOString()
  );
}

if (publishedBefore) {
  searchParams.set(
    "publishedBefore",
    new Date(`${publishedBefore}T23:59:59Z`).toISOString()
  );
}

const searchResponse = await fetch(
  `https://www.googleapis.com/youtube/v3/search?${searchParams}`
);

const searchData = await searchResponse.json();

if (!searchResponse.ok) {
  throw new Error(
    searchData?.error?.message || "YouTube search failed."
  );
}

const items = searchData.items || [];

if (!items.length) {
  setVideos([]);
  setLoading(false);
  return;
}

const videoIds = items
  .map((item) => item.id?.videoId)
  .filter(Boolean);

// Get duration + statistics
const detailsParams = new URLSearchParams({
  part: "contentDetails,statistics",
  id: videoIds.join(","),
  key: API_KEY,
});

const detailsResponse = await fetch(
  `https://www.googleapis.com/youtube/v3/videos?${detailsParams}`
);

const detailsData = await detailsResponse.json();

if (!detailsResponse.ok) {
  throw new Error(
    detailsData?.error?.message ||
      "Could not get video details."
  );
}

// Map video details
const videoDetailsMap = {};

(detailsData.items || []).forEach((video) => {
  videoDetailsMap[video.id] = {
    duration: formatDuration(video.contentDetails.duration),
    views: Number(video.statistics?.viewCount || 0),
  };
});

// Combine everything
const finalVideos = items.map((item) => ({
  id: item.id.videoId,
  title: item.snippet.title,
  channel: item.snippet.channelTitle,
  thumbnail:
    item.snippet.thumbnails?.medium?.url ||
    item.snippet.thumbnails?.default?.url,
  publishedAt: item.snippet.publishedAt,
  duration:
    videoDetailsMap[item.id.videoId]?.duration || "00:00",
  views:
    videoDetailsMap[item.id.videoId]?.views || 0,
}));

      setVideos(finalVideos);
    } catch (err) {
      setError(
        err.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // COPY
  // ==========================================

  const copyTitle = async (title, index) => {
    await navigator.clipboard.writeText(title);

    setCopied(index);

    setTimeout(() => {
      setCopied(null);
    }, 1500);
  };

   const formatViews = (views) => {
  const number = Number(views || 0);

  if (number >= 1_000_000_000) {
    return `${(number / 1_000_000_000).toFixed(1)}B`;
  }

  if (number >= 1_000_000) {
    return `${(number / 1_000_000).toFixed(1)}M`;
  }

  if (number >= 1_000) {
    return `${(number / 1_000).toFixed(1)}K`;
  }

  return number.toLocaleString();
};

  return (
    <Layout>
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-full px-6 py-10">

        {/* =================================
            HEADER
        ================================= */}

        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
             Search
          </h1>

          <p className="mt-2 text-slate-500">
            Search and get video titles,
            durations, channels and thumbnails.
          </p>
        </div>

        {/* =================================
            SEARCH BOX
        ================================= */}

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

<div className="grid gap-5 md:grid-cols-[1fr_180px_180px_180px_auto]">
          
            {/* Query */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Search Query
              </label>

              <input
                value={query}
                onChange={(e) =>
                  setQuery(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    searchYouTube();
                  }
                }}
                placeholder="search"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {/* Max Results */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Max Results
              </label>

              <input
                type="number"
                min="1"
                max="50"
                value={maxResults}
                onChange={(e) =>
                  setMaxResults(e.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

{/* Published After */}
<div>
  <label className="mb-2 block text-sm font-semibold text-slate-700">
    Published After
  </label>

  <input
    type="date"
    value={publishedAfter}
    onChange={(e) => setPublishedAfter(e.target.value)}
    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
  />
</div>

{/* Published Before */}
<div>
  <label className="mb-2 block text-sm font-semibold text-slate-700">
    Published Before
  </label>

  <input
    type="date"
    value={publishedBefore}
    onChange={(e) => setPublishedBefore(e.target.value)}
    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
  />
</div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                onClick={searchYouTube}
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 md:w-auto"
              >
                {loading
                  ? "Searching..."
                  : "Search"}
              </button>
            </div>

          </div>

                <input
          type="checkbox"
          checked={showMedia}
          onChange={(e) => setShowMedia(e.target.checked)}
        />
        Show

        </section>


        {/* =================================
            ERROR
        ================================= */}

        {error && (
          <div className="mt-6 rounded-xl border border-red-100 bg-red-50 px-5 py-4 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* =================================
            RESULTS HEADER
        ================================= */}

        {videos.length > 0 && (
          <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="flex flex-col gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <div className="flex items-center gap-3">

                  <h2 className="font-semibold">
                    Search Results
                  </h2>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                    {videos.length} videos
                  </span>

                </div>

                <p className="mt-1 text-sm text-slate-500">
                  Results for "{query}"
                </p>
              </div>

            </div>

            {/* =================================
                VIDEO LIST
            ================================= */}

            <div className="divide-y divide-slate-100">

              {videos.map((video, index) => (
                <div
                  key={video.id}
                  className="group p-5 transition hover:bg-slate-50"
                >

                  <div className="flex gap-5">

                    {/* Thumbnail */}
                    <a
                      href={`https://www.youtube.com/watch?v=${video.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative hidden w-48 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:block"
                    >
                        {showMedia && (
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="aspect-video h-full w-full object-cover transition group-hover:scale-105"
                      />
                          )}

                    </a>

                    {/* Info */}
                    <div className="min-w-0 flex-1">

                      <div className="flex items-start justify-between gap-4">

                        <div className="min-w-0">

                          <a
                            href={`https://www.youtube.com/watch?v=${video.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="line-clamp-2 font-semibold leading-6 text-slate-800 transition hover:text-blue-600"
                          >
                            {video.title}
                          </a>

                          <p className="mt-2 text-sm text-slate-500">
                                      {video.channel} · {video.duration}
                                    </p>
                                    
                                    <div className="mt-3 flex flex-wrap gap-2">
                                      <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                                        👁 {formatViews(video.views)} views
                                      </span>
                                    
                                      <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                                        📅 {new Date(video.publishedAt).toLocaleDateString()}
                                      </span>
                                    </div>

                        </div>

                        <button
                          onClick={() =>
                            copyTitle(
                              `https://www.youtube.com/watch?v=${video.id}`,
                              index
                            )
                          }
                          className="shrink-0 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                        >
                          {copied === index
                            ? "✓ Copied"
                            : "Copy"}
                        </button>

                      </div>
                      
                    </div>

                  </div>

                </div>
              ))}

            </div>

          </section>
        )}

        {/* =================================
            EMPTY STATE
        ================================= */}

        {!loading && !videos.length && !error && (
          <div className="mt-6 flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white">

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-2xl">
            </div>

            <p className="font-semibold text-slate-700">
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Enter a query and click Search.
            </p>

          </div>
        )}

        {/* =================================
            LOADING
        ================================= */}

        {loading && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

            <div className="flex items-center justify-center gap-3">

              <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />

              <span className="text-sm font-medium text-slate-500">
                Searching YouTube...
              </span>

            </div>

          </div>
        )}

      </main>
    </div>
    </Layout>
  );
}
