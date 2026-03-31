'use client';
import { VideoItem } from "@/types";
import { useEffect, useRef, useState } from "react";

// ─── YouTube helper ───────────────────────────────────────────────────────────

/**
 * Extract YouTube video ID from any YouTube URL:
 *   - https://www.youtube.com/watch?v=ID
 *   - https://youtu.be/ID
 *   - https://www.youtube.com/shorts/ID
 * Returns null if not a YouTube URL.
 */
function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (!u.hostname.includes("youtube.com") && !u.hostname.includes("youtu.be")) {
      return null;
    }
    // Shorts: /shorts/ID
    const shortsMatch = u.pathname.match(/\/shorts\/([^/?&]+)/);
    if (shortsMatch) return shortsMatch[1];
    // Watch: ?v=ID
    const v = u.searchParams.get("v");
    if (v) return v;
    // youtu.be/ID
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
    return null;
  } catch {
    return null;
  }
}

// ─── YouTube Card ─────────────────────────────────────────────────────────────

function YouTubeCard({
  youtubeId,
  onClick,
  widthStyle,
}: {
  youtubeId: string;
  onClick: () => void;
  widthStyle?: React.CSSProperties;
}) {
  const [hovered, setHovered] = useState(false);
  const [iframeMounted, setIframeMounted] = useState(false);

  const thumbnail = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  const embedSrc = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&modestbranding=1&playsinline=1&rel=0`;

  const handleHoverStart = () => {
    setHovered(true);
    if (!iframeMounted) setIframeMounted(true);
  };

  const handleClick = () => {
    // On touch devices, first tap = hover/play; second tap = open lightbox
    if (!hovered) {
      handleHoverStart();
    } else {
      onClick();
    }
  };

  return (
    <div
      className="cursor-pointer rounded-lg relative overflow-hidden shrink-0"
      style={{ aspectRatio: "9/16", ...widthStyle }}
      onClick={handleClick}
      onMouseEnter={handleHoverStart}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Thumbnail — fades out when hovered/playing */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbnail}
        alt="YouTube video thumbnail"
        className="absolute inset-0 w-full h-full object-cover transition-[opacity,filter] duration-300 ease-in-out"
        style={{
          opacity: hovered ? 0 : 1,
          filter: hovered ? "brightness(0.6)" : "brightness(1)",
          pointerEvents: "none",
        }}
      />

      {/* YouTube iframe — mounted once on first hover, shown only when hovered */}
      {iframeMounted && (
        <iframe
          className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300 ease-in-out"
          src={embedSrc}
          allow="autoplay; encrypted-media"
          allowFullScreen={false}
          title="YouTube video preview"
          style={{ border: "none", opacity: hovered ? 1 : 0 }}
        />
      )}
    </div>
  );
}

// ─── MP4 Card ─────────────────────────────────────────────────────────────────

function Mp4Card({
  src,
  onClick,
  widthStyle,
}: {
  src: string;
  onClick: () => void;
  widthStyle?: React.CSSProperties;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Intersection observer — lazy load
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loaded) {
            const source = el.querySelector("source");
            if (source) {
              const dataSrc = source.getAttribute("data-src");
              if (dataSrc) source.setAttribute("src", dataSrc);
              el.load();
              setLoaded(true);
              obs.unobserve(el);
            }
          }
        });
      },
      { rootMargin: "200px 0px", threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [loaded]);

  const handleMouseEnter = () => {
    const v = videoRef.current;
    if (!v) return;
    if (!loaded) {
      const source = v.querySelector("source");
      if (source) {
        const dataSrc = source.getAttribute("data-src");
        if (dataSrc) source.setAttribute("src", dataSrc);
        v.load();
        setLoaded(true);
      }
    }
    v.play().catch(() => {});
    v.style.filter = "brightness(0.6)";
  };

  const handleMouseLeave = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.style.filter = "";
  };

  return (
    <div
      className="cursor-pointer rounded-lg relative overflow-hidden shrink-0"
      style={{ aspectRatio: "9/16", ...widthStyle }}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        playsInline
        muted
        preload="none"
        loop
        className="absolute inset-0 w-full h-full transition-[filter] duration-300 ease-in-out"
        style={{ objectFit: "cover" }}
      >
        <source data-src={src} type="video/mp4" />
      </video>
    </div>
  );
}

// ─── Public VideoCard ─────────────────────────────────────────────────────────

export const VideoCard = ({
  video,
  onClick,
  widthStyle,
}: {
  video: VideoItem;
  onClick: () => void;
  widthStyle?: React.CSSProperties;
}) => {
  const youtubeId = getYouTubeId(video.src);

  if (youtubeId) {
    return (
      <YouTubeCard
        youtubeId={youtubeId}
        onClick={onClick}
        widthStyle={widthStyle}
      />
    );
  }

  return <Mp4Card src={video.src} onClick={onClick} widthStyle={widthStyle} />;
};