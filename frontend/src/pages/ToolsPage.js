
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

import Layout from "./Layout";

export default function ToolsPage() {
  const { id } = useParams();

    const [showV, setShowV] = useState(false);

  useEffect(() => {
    document.title = "Tools";
  }, []);

  const [domains, setDomains] = useState("");

  const uniqueDomains = [
    ...new Set(
      domains
        .split(/\r?\n/)
        .map((x) => x.trim())
        .filter(Boolean)
    ),
  ];

  const copyDomains = async () => {
    await navigator.clipboard.writeText(
      uniqueDomains.join("\n")
    );
  };

  /* =========================
     YOUTUBE
  ========================= */

  const [url, setUrl] = useState(
    id
      ? `https://www.youtube.com/watch?v=${id}`
      : ""
  );
  const [jumpTime, setJumpTime] = useState("");

  const [videoLoaded, setVideoLoaded] = useState(false);
  const [error, setError] = useState("");

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const iframeRef = useRef(null);

  /* =========================
     GET YOUTUBE ID
  ========================= */

  const getVideoId = (value) => {
    try {
      const u = new URL(value);

      // youtube.com/watch?v=VIDEO_ID
      if (
        (u.hostname === "youtube.com" ||
          u.hostname === "www.youtube.com") &&
        u.pathname === "/watch"
      ) {
        return u.searchParams.get("v");
      }

      // youtu.be/VIDEO_ID
      if (
        u.hostname === "youtu.be" ||
        u.hostname === "www.youtu.be"
      ) {
        return u.pathname
          .substring(1)
          .split("/")[0];
      }

      // youtube.com/live/VIDEO_ID
      if (
        (u.hostname === "youtube.com" ||
          u.hostname === "www.youtube.com") &&
        u.pathname.startsWith("/live/")
      ) {
        return u.pathname
          .split("/live/")[1]
          .split("/")[0];
      }

      // youtube.com/embed/VIDEO_ID
      if (u.pathname.startsWith("/embed/")) {
        return u.pathname
          .split("/embed/")[1]
          .split("/")[0];
      }
    } catch {
      return null;
    }

    return null;
  };

  /* =========================
     LOAD VIDEO
  ========================= */

  const loadVideo = () => {
    const videoId = getVideoId(url.trim());

    if (!videoId) {
      setError("Invalid YouTube URL");
      setVideoLoaded(false);
      return;
    }

    setError("");
    setVideoLoaded(true);

    setCurrentTime(0);
    setDuration(0);
  };

  /* =========================
     YOUTUBE COMMAND
  ========================= */

  const youtubeCommand = (command, args = []) => {
    const iframe = iframeRef.current;

    if (!iframe?.contentWindow) return;

    iframe.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func: command,
        args,
      }),
      "https://www.youtube-nocookie.com"
    );
  };

  /* =========================
     LISTEN TO YOUTUBE
  ========================= */

  useEffect(() => {
    const handleMessage = (event) => {
      if (
        event.origin !==
        "https://www.youtube-nocookie.com"
      ) {
        return;
      }

      try {
        const data =
          typeof event.data === "string"
            ? JSON.parse(event.data)
            : event.data;

        if (
          data?.event === "infoDelivery" &&
          data.info
        ) {
          if (
            typeof data.info.currentTime ===
            "number"
          ) {
            setCurrentTime(
              data.info.currentTime
            );
          }

          if (
            typeof data.info.duration ===
            "number"
          ) {
            setDuration(data.info.duration);
          }
        }
      } catch {
        // Ignore non JSON messages
      }
    };

    window.addEventListener(
      "message",
      handleMessage
    );

    return () => {
      window.removeEventListener(
        "message",
        handleMessage
      );
    };
  }, []);

  /* =========================
     REQUEST VIDEO INFO
  ========================= */

  useEffect(() => {
    if (!videoLoaded) return;

    const interval = setInterval(() => {
      const iframe = iframeRef.current;

      if (!iframe?.contentWindow) return;

      iframe.contentWindow.postMessage(
        JSON.stringify({
          event: "listening",
          id: 1,
          channel: "html5",
        }),
        "https://www.youtube-nocookie.com"
      );
    }, 250);

    return () => clearInterval(interval);
  }, [videoLoaded]);

  /* =========================
     CONTROLS
  ========================= */

  const playVideo = () => {
    youtubeCommand("playVideo");
  };

  const pauseVideo = () => {
    youtubeCommand("pauseVideo");
  };

  const skipBack = () => {
    youtubeCommand("seekTo", [
      Math.max(0, currentTime - 10),
      true,
    ]);
  };

  const skipForward = () => {
    youtubeCommand("seekTo", [
      currentTime + 10,
      true,
    ]);
  };

  /* =========================
     TIME
  ========================= */

  const timeToSeconds = (time) => {
    const parts = time.trim().split(":");

    if (parts.length === 1) {
      const seconds = Number(parts[0]);

      return Number.isFinite(seconds)
        ? seconds
        : null;
    }

    if (parts.length === 2) {
      const minutes = Number(parts[0]);
      const seconds = Number(parts[1]);

      if (
        !Number.isFinite(minutes) ||
        !Number.isFinite(seconds)
      ) {
        return null;
      }

      return minutes * 60 + seconds;
    }

    if (parts.length === 3) {
      const hours = Number(parts[0]);
      const minutes = Number(parts[1]);
      const seconds = Number(parts[2]);

      if (
        !Number.isFinite(hours) ||
        !Number.isFinite(minutes) ||
        !Number.isFinite(seconds)
      ) {
        return null;
      }

      return (
        hours * 3600 +
        minutes * 60 +
        seconds
      );
    }

    return null;
  };

  const jumpToTime = () => {
    const seconds = timeToSeconds(jumpTime);

    if (
      seconds === null ||
      seconds < 0
    ) {
      setError(
        "Invalid time. Example: 1:30 or 1:23:45"
      );

      return;
    }

    setError("");

    youtubeCommand("seekTo", [
      seconds,
      true,
    ]);

    youtubeCommand("playVideo");
  };

  const formatTime = (seconds) => {
    if (
      !Number.isFinite(seconds) ||
      seconds < 0
    ) {
      return "00:00";
    }

    seconds = Math.floor(seconds);

    const hours = Math.floor(
      seconds / 3600
    );

    const minutes = Math.floor(
      (seconds % 3600) / 60
    );

    const secs = seconds % 60;

    if (hours > 0) {
      return (
        String(hours).padStart(2, "0") +
        ":" +
        String(minutes).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0")
      );
    }

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(secs).padStart(2, "0")
    );
  };

  return (

    <Layout>
    <div className="min-h-screen bg-slate-50 text-slate-900">


      <main className="mx-auto max-w-full px-6 py-10">

        {/* =========================
            PAGE HEADER
        ========================= */}

        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Tools
          </h1>

          <p className="mt-2 text-slate-500">
            Useful utilities for domains
          </p>
        </div>

        {/* =========================
            DUPLICATE DOMAINS
        ========================= */}

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Remove Duplicate Domains
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Paste your domains, one per line.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              {uniqueDomains.length} unique
            </span>
          </div>

          <textarea
            value={domains}
            onChange={(e) =>
              setDomains(e.target.value)
            }
            placeholder={`example.com
google.com
example.com
github.com
google.com`}
            className="h-56 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
          />

          <div className="mt-4 flex justify-end">
            <button
              onClick={copyDomains}
              disabled={!uniqueDomains.length}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
            >
              Copy Unique Domains
            </button>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold">
              Result
            </label>

            <textarea
              readOnly
              value={uniqueDomains.join("\n")}
              placeholder="Unique domains will appear here..."
              className="h-56 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 outline-none"
            />
          </div>

        </section>

        {/* =========================
            YOUTUBE PLAYER
        ========================= */}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5">
          </div>

          {/* URL */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={url}
              onChange={(e) =>
                setUrl(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  loadVideo();
                }
              }}
              placeholder=""
              className="flex-1 rounded-xl border text-white border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />

            <button
              onClick={loadVideo}
              className="rounded-xl bg-slate-50 px-6 py-3 text-sm font-semibold text-white shadow-sm transition"
            >
              Load
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {/* Player */}
          

          {/* Time */}
          <div className="mt-4 text-center font-mono text-xs text-slate-500">
            {formatTime(currentTime)}
            {" - "}
            {formatTime(duration)}
          </div>

          {/* Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">

            <button
              onClick={playVideo}
              disabled={!videoLoaded}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ▶
            </button>

            <button
              onClick={pauseVideo}
              disabled={!videoLoaded}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ⏸
            </button>

            <button
              onClick={skipBack}
              disabled={!videoLoaded}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ↶
            </button>

            <button
              onClick={skipForward}
              disabled={!videoLoaded}
              className="rounded-xl text-white border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold  shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ↷
            </button>

          </div>

          {/* Jump */}
          <div className="mx-auto mt-5 flex max-w-md gap-2">

            <input
              value={jumpTime}
              onChange={(e) =>
                setJumpTime(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  jumpToTime();
                }
              }}
              placeholder=""
              className="min-w-0 flex-1 text-green-400 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />

            <button
              onClick={jumpToTime}
              disabled={!videoLoaded}
              className="rounded-xl bg-slate-50 px-5 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
            >
              Jump
            </button>

          </div>

          <div className="mt-[5000px] overflow-hidden rounded-2xl bg-slate-950">
            {videoLoaded ? (
              <iframe
                ref={iframeRef}
                className="aspect-video w-50"
                src={(() => {
                  const videoId =
                    getVideoId(url);

                  const origin =
                    encodeURIComponent(
                      window.location.origin
                    );

                  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${origin}`;
                })()}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div className="flex aspect-video items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-white">
                    ▶
                  </div>

                  <p className="font-medium text-white">
                    No video loaded
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Paste a YouTube URL above
                  </p>
                </div>
              </div>
            )}
          </div>

        </section>

      </main>
    </div>
    </Layout>
  );
}
