'use client';
import { VideoItem } from "@/types";
import { VideoCard } from "../cards/VideoCard";
import { useEffect, useRef, useState } from "react";

export const VideoCarousel = ({
  videos,
  onVideoClick,
}: {
  videos: VideoItem[];
  onVideoClick: (index: number) => void;
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  // Tính width card theo container thực tế
  const [cardWidth, setCardWidth] = useState<number>(180); // default mobile fallback

  useEffect(() => {
    const GAP = 12;
    const calculate = () => {
      const containerW = wrapRef.current?.offsetWidth ?? window.innerWidth - 40;
      const w = window.innerWidth;
      let cols: number;
      if (w >= 1024) cols = 4;
      else if (w >= 768) cols = 2;
      else cols = 1.75;
      setCardWidth((containerW - GAP * (Math.floor(cols) - 1)) / cols);
    };
    // Delay 1 frame to ensure wrapRef has layout
    const raf = requestAnimationFrame(calculate);
    window.addEventListener("resize", calculate);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", calculate);
    };
  }, []);

  // Mouse drag to scroll
  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX;
    scrollStart.current = trackRef.current?.scrollLeft ?? 0;
    if (trackRef.current) trackRef.current.style.cursor = "grabbing";
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    const dx = e.pageX - startX.current;
    trackRef.current.scrollLeft = scrollStart.current - dx;
  };

  const onMouseUp = () => {
    isDragging.current = false;
    if (trackRef.current) trackRef.current.style.cursor = "grab";
  };

  // Touch drag to scroll
  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].pageX;
    scrollStart.current = trackRef.current?.scrollLeft ?? 0;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!trackRef.current) return;
    const dx = e.touches[0].pageX - startX.current;
    trackRef.current.scrollLeft = scrollStart.current - dx;
  };

  return (
    <div ref={wrapRef} className="relative w-full">
      {/* Scrollable track */}
      <div
        ref={trackRef}
        className="flex items-center justify-start md:justify-center gap-3 overflow-x-auto pb-2 select-none [&::-webkit-scrollbar]:hidden "
        style={{
          cursor: "grab",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
      >
        {videos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            widthStyle={{ width: cardWidth, flexShrink: 0, minWidth: 0 }}
            onClick={() => {
              if (!isDragging.current) onVideoClick(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}