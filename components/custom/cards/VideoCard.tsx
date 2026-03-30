'use client';
import { VideoItem } from "@/types";
import { useEffect, useRef, useState } from "react";

export const VideoCard = ({
  video,
  onClick,
  widthStyle,
}: {
  video: VideoItem;
  onClick: () => void;
  widthStyle?: React.CSSProperties;
}) => {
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
        <source data-src={video.src} type="video/mp4" />
      </video>
    </div>
  );
}