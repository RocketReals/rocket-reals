"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Logo from "./Logo";
import CTABtn from "./CTABtn";
import { VideoItem } from "@/types";
import { VideoCarousel } from "./carousels/VideoCarousel";
import { WhyCarousel } from "./carousels/WhyCarousel";
import Image from "next/image";

// ─── YouTube helper ───────────────────────────────────────────────────────────

function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (!u.hostname.includes("youtube.com") && !u.hostname.includes("youtu.be")) return null;
    const shortsMatch = u.pathname.match(/\/shorts\/([^/?&]+)/);
    if (shortsMatch) return shortsMatch[1];
    const v = u.searchParams.get("v");
    if (v) return v;
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
    return null;
  } catch {
    return null;
  }
}



// ─── Data ────────────────────────────────────────────────────────────────────

const VIDEOS: VideoItem[] = [
  {
    id: "masa",
    src: "https://youtube.com/shorts/aC6eDUugsyo",
    category: "food-beverage",
    demo: "neutral",
    location: "da-nang",
  },
  {
    id: "portland-leather-goods",
    src: "https://youtube.com/shorts/hapw5N7X-e4",
    category: "apparel-accessories-tnesn",
    demo: "female",
    location: "da-nang",
  },
  {
    id: "larineco",
    src: "https://youtube.com/shorts/opbJFNuE70s",
    category: "health-beauty",
    demo: "neutral",
    location: "da-nang",
  },
  // {
  //   id: "masa",
  //   src: "https://youtube.com/shorts/aC6eDUugsyo",
  //   category: "food-beverage",
  //   demo: "neutral",
  //   location: "da-nang",
  // },
  // {
  //   id: "portland-leather-goods",
  //   src: "https://youtube.com/shorts/hapw5N7X-e4",
  //   category: "apparel-accessories-tnesn",
  //   demo: "female",
  //   location: "da-nang",
  // },
  // {
  //   id: "larineco",
  //   src: "https://youtube.com/shorts/opbJFNuE70s",
  //   category: "health-beauty",
  //   demo: "neutral",
  //   location: "da-nang",
  // },
//   {
//     id: "moonbrew",
//     src: "https://youtube.com/shorts/C4ofIG97wB0",
//     category: "nutritional-supplements",
//     demo: "neutral",
//     location: "new-york-city",
//   },
//  {
//     id: "masa1",
//     src: "https://youtube.com/shorts/InhBW7nmMqc",
//     category: "food-beverage",
//     demo: "neutral",
//     location: "da-nang",
//   },
];



// ─── Why Copy ────────────────────────────────────────────────────────────────

const WHY_ITEMS = [
  "The internet is drowning in AI faces, recycled UGC, and influencers nobody trusts anymore. Audiences aren't just ignoring ads — they're allergic. Their thumb knows before their brain does.",
  "There's one thing AI can't fake and no studio can script: real human reactions, raw and unfiltered, from people who've never seen your product before.",
  "We take your product to the streets, find your exact demographic, and capture what no brief can manufacture: genuine human emotion. By the time your viewer realizes they're watching an ad, they're already invested in it.",
];

// ─── Main Component ──────────────────────────────────────────────────────────

export default function VideoLibrary() {
  const buttonsRef = useRef<HTMLDivElement>(null);
  // Filter state
  const [categoryFilter, setCategoryFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [demoFilter, setDemoFilter] = useState("");

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Mute state
  const [muted, setMuted] = useState(true);
  const [showMute, setShowMute] = useState(false);

  // Responsive: detect mobile
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const lightboxVideoRef = useRef<HTMLVideoElement>(null);

  // Filtered videos
  const filtered = VIDEOS.filter((v) => {
    if (categoryFilter && v.category !== categoryFilter) return false;
    if (locationFilter && v.location !== locationFilter) return false;
    if (demoFilter && v.demo !== demoFilter) return false;
    return true;
  });

  // Derived — current lightbox video info
  const currentVideo = filtered[lightboxIndex];
  const currentYouTubeId = currentVideo ? getYouTubeId(currentVideo.src) : null;
  const isYouTube = !!currentYouTubeId;

  // Keyboard nav for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        const dir = e.key === "ArrowUp" ? -1 : 1;
        setLightboxIndex((i) => {
          const next = i + dir;
          if (next < 0 || next >= filtered.length) return i;
          return next;
        });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxOpen, filtered.length]);

  // Load video when lightbox index changes (MP4 only)
  useEffect(() => {
    if (!lightboxOpen) return;
    if (isYouTube) {
      // YouTube — no <video> element needed, iframe handles it
      setShowMute(false);
      return;
    }
    const vid = lightboxVideoRef.current;
    if (!vid) return;
    const src = filtered[lightboxIndex]?.src;
    if (src) {
      vid.src = src;
      vid.muted = muted;
      vid.load();
      vid.play().catch(() => {});
      setShowMute(true);
    }
  }, [lightboxOpen, lightboxIndex, filtered, isYouTube]);

  // Sync muted
  useEffect(() => {
    const vid = lightboxVideoRef.current;
    if (vid) vid.muted = muted;
  }, [muted]);

  function openLightbox(index: number) {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    setLightboxOpen(false);
    setShowMute(false);
    document.body.style.overflow = "";
    const vid = lightboxVideoRef.current;
    if (vid) {
      vid.pause();
      vid.src = "";
    }
  }

  return (
    <>
      {/* ── Lightbox — rendered into document.body via portal (escapes InView stacking context) ── */}
      {lightboxOpen && createPortal(
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            display: "flex",
            flexDirection: "column",
            width: "100vw",
            maxWidth: "100vw",
            height: "100dvh",
            maxHeight: "100dvh",
            overflow: "hidden",
            background: "radial-gradient(circle, #333 0%, #000 100%)",
          }}
        >
          {isMobile ? (
            /* ══════════════════════════════════════════════════
               MOBILE LAYOUT
               - Video fills most of the screen (9:16 centered)
               - Nav bar at the bottom: [prev] [close] [mute?] [next]
               ══════════════════════════════════════════════════ */
            <>
              {/* Top hint bar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px 0", flexShrink: 0 }}>
                <p style={{ color: "var(--sky--lighter)", textTransform: "uppercase", fontSize: "0.65rem", letterSpacing: "0.04em", margin: 0 }}>
                  ESC to close
                </p>
                <p style={{ color: "var(--sky--lighter)", textTransform: "uppercase", fontSize: "0.65rem", letterSpacing: "0.04em", margin: 0 }}>
                  ⬆ ⬇ to browse
                </p>
              </div>

              {/* Video — fills remaining height */}
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "8px 16px", minHeight: 0 }}>
                <div
                  style={{
                    aspectRatio: "9/16",
                    width: "auto",
                    height: "100%",
                    maxWidth: "100%",
                    backgroundColor: "#000",
                    borderRadius: "0.75rem",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {isYouTube && currentYouTubeId ? (
                    <iframe
                      key={currentYouTubeId}
                      style={{ width: "100%", height: "100%", border: "none" }}
                      src={`https://www.youtube.com/embed/${currentYouTubeId}?autoplay=1&mute=${muted ? 1 : 0}&loop=1&playlist=${currentYouTubeId}&controls=1&modestbranding=1&playsinline=1&rel=0`}
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                      title="YouTube video"
                    />
                  ) : (
                    <video
                      ref={lightboxVideoRef}
                      playsInline
                      loop
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    >
                      <source src="" type="video/mp4" />
                    </video>
                  )}

                  {/* CTA overlay bottom */}
                  {/* <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 8px 8px", zIndex: 2 }}>
                   <CTABtn
                   buttonsRef={buttonsRef}
                   />
                  </div> */}
                </div>
              </div>

              {/* Bottom nav bar */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", padding: "8px 16px 16px", flexShrink: 0 }}>
                {/* Prev */}
                <button
                  onClick={() => setLightboxIndex((i) => Math.max(0, i - 1))}
                  aria-label="Previous"
                  style={{
                    border: "1px solid var(--sky--lighter)", color: "var(--sky--lighter)",
                    cursor: "pointer", borderRadius: "100%", display: "flex",
                    justifyContent: "center", alignItems: "center",
                    width: "3rem", height: "3rem", background: "transparent",
                    opacity: lightboxIndex === 0 ? 0.2 : 1,
                    pointerEvents: lightboxIndex === 0 ? "none" : "auto",
                    transition: "all 0.2s ease",
                  }}
                >
                  <i className="ph ph-caret-up" style={{ fontSize: "1.25rem" }} />
                </button>

                {/* Close */}
                <button
                  onClick={closeLightbox}
                  aria-label="Close"
                  style={{
                    border: "1px solid var(--sky--lighter)", color: "var(--sky--lighter)",
                    cursor: "pointer", borderRadius: "100%", display: "flex",
                    justifyContent: "center", alignItems: "center",
                    width: "2.5rem", height: "2.5rem", background: "transparent",
                    transition: "all 0.2s ease",
                  }}
                >
                  <i className="ph ph-x" style={{ fontSize: "1rem" }} />
                </button>

                {/* Mute (MP4 only) */}
                {showMute && (
                  <button
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? "Unmute" : "Mute"}
                    style={{
                      border: "1px solid var(--sky--lighter)", color: "var(--sky--lighter)",
                      cursor: "pointer", borderRadius: "100%", display: "flex",
                      justifyContent: "center", alignItems: "center",
                      width: "2.5rem", height: "2.5rem", background: "transparent",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <i className={muted ? "ph ph-speaker-simple-slash" : "ph ph-speaker-simple-high"} style={{ fontSize: "1rem" }} />
                  </button>
                )}

                {/* Next */}
                <button
                  onClick={() => setLightboxIndex((i) => Math.min(filtered.length - 1, i + 1))}
                  aria-label="Next"
                  style={{
                    border: "1px solid var(--sky--lighter)", color: "var(--sky--lighter)",
                    cursor: "pointer", borderRadius: "100%", display: "flex",
                    justifyContent: "center", alignItems: "center",
                    width: "3rem", height: "3rem", background: "transparent",
                    opacity: lightboxIndex === filtered.length - 1 ? 0.2 : 1,
                    pointerEvents: lightboxIndex === filtered.length - 1 ? "none" : "auto",
                    transition: "all 0.2s ease",
                  }}
                >
                  <i className="ph ph-caret-down" style={{ fontSize: "1.25rem" }} />
                </button>
              </div>
            </>
          ) : (
            /* ══════════════════════════════════════════════════
               DESKTOP LAYOUT — mirrors the original site
               - 9/16 viewer centered, padding 5vh 20px 12px
               - Nav column absolutely positioned 6rem to the right
               ══════════════════════════════════════════════════ */
            <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "5vh 20px 12px", overflow: "hidden" }}>
              {/* library-lightbox-viewer */}
              <div
                style={{
                  aspectRatio: "9/16",
                  display: "flex",
                  flexFlow: "column" as const,
                  width: "100%",
                  maxWidth: "none",
                  height: "100%",
                  maxHeight: "none",
                  margin: "auto",
                  padding: 0,
                  position: "relative",
                }}
              >
                {/* library-lightbox-controls-wrapper */}
                <div
                  style={{
                    maxWidth: "500px",
                    height: "100%",
                    margin: "auto",
                    position: "relative",
                    width: "100%",
                  }}
                >
                  {/* Hint texts — absolute top */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      position: "absolute",
                      inset: "0% 0% auto",
                      marginTop: "-3.5vh",
                    }}
                  >
                    <p style={{ color: "var(--sky--lighter)", letterSpacing: "-0.01rem", textTransform: "uppercase", fontSize: "1.8vh", margin: 0 }}>
                      ESCape to close
                    </p>
                    <p style={{ color: "var(--sky--lighter)", letterSpacing: "-0.01rem", textTransform: "uppercase", fontSize: "1.8vh", margin: 0 }}>
                      ⬆ and ⬇ to browse
                    </p>
                  </div>

                  {/* library-lightbox-wrapper */}
                  <div
                    style={{
                      aspectRatio: "9/16",
                      backgroundColor: "#000",
                      borderRadius: "1rem",
                      width: "100%",
                      maxWidth: "500px",
                      height: "100%",
                      maxHeight: "100%",
                      margin: "auto",
                      padding: 0,
                      position: "relative",
                      overflow: "visible",
                    }}
                  >
                    {/* library-lightbox-frame */}
                    <div
                      style={{
                        aspectRatio: "9/16",
                        width: "100%",
                        height: "100%",
                        paddingBottom: 0,
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "1rem",
                      }}
                    >
                      {isYouTube && currentYouTubeId ? (
                        <iframe
                          key={currentYouTubeId}
                          style={{ width: "100%", height: "100%", border: "none", objectFit: "fill" }}
                          src={`https://www.youtube.com/embed/${currentYouTubeId}?autoplay=1&mute=${muted ? 1 : 0}&loop=1&playlist=${currentYouTubeId}&controls=1&modestbranding=1&playsinline=1&rel=0`}
                          allow="autoplay; encrypted-media"
                          allowFullScreen
                          title="YouTube video"
                        />
                      ) : (
                        <video
                          ref={lightboxVideoRef}
                          playsInline
                          loop
                          style={{ width: "100%", height: "100%", objectFit: "fill" }}
                        >
                          <source src="" type="video/mp4" />
                        </video>
                      )}
                    </div>

                    {/* CTA — absolute bottom */}
                    <div style={{ position: "absolute", inset: "auto 0% 0%", zIndex: 9, padding: "0 8px 8px" }}>
                      <CTABtn 
                      buttonsRef={buttonsRef}
                      />
                    </div>

                    {/* Nav column — 6rem to the right, vertically centered */}
                    <div
                      style={{
                        display: "flex",
                        flexFlow: "column" as const,
                        gap: "0.75rem",
                        justifyContent: "flex-start",
                        alignItems: "center",
                        position: "absolute",
                        inset: "50% -6rem auto auto",
                        transform: "translateY(-50%)",
                      }}
                    >
                      {/* Prev */}
                      <button
                        onClick={() => setLightboxIndex((i) => Math.max(0, i - 1))}
                        aria-label="Previous"
                        style={{
                          border: "1px solid var(--sky--lighter)", color: "var(--sky--lighter)",
                          cursor: "pointer", borderRadius: "100%", display: "flex",
                          justifyContent: "center", alignItems: "center",
                          width: "4rem", height: "4rem",
                          transition: "all 0.25s ease-in-out", background: "transparent",
                          opacity: lightboxIndex === 0 ? 0.2 : 1,
                          pointerEvents: lightboxIndex === 0 ? "none" : "auto",
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.color = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.2)"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.color = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
                      >
                        <i className="ph ph-caret-up" style={{ fontSize: "1.5rem" }} />
                      </button>

                      {/* Close + Mute row */}
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button
                          onClick={closeLightbox}
                          aria-label="Close"
                          style={{
                            border: "1px solid var(--sky--lighter)", color: "var(--sky--lighter)",
                            cursor: "pointer", borderRadius: "100%", display: "flex",
                            justifyContent: "center", alignItems: "center",
                            width: "2.5rem", height: "2.5rem",
                            transition: "all 0.25s ease-in-out", background: "transparent",
                          }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.color = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.2)"; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.color = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
                        >
                          <i className="ph ph-x" style={{ fontSize: "1rem" }} />
                        </button>
                        {showMute && (
                          <button
                            onClick={() => setMuted((m) => !m)}
                            aria-label={muted ? "Unmute" : "Mute"}
                            style={{
                              border: "1px solid var(--sky--lighter)", color: "var(--sky--lighter)",
                              cursor: "pointer", borderRadius: "100%", display: "flex",
                              justifyContent: "center", alignItems: "center",
                              width: "2.5rem", height: "2.5rem",
                              transition: "all 0.25s ease-in-out", background: "transparent",
                            }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.color = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.2)"; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.color = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
                          >
                            <i className={muted ? "ph ph-speaker-simple-slash" : "ph ph-speaker-simple-high"} style={{ fontSize: "1rem" }} />
                          </button>
                        )}
                      </div>

                      {/* Next */}
                      <button
                        onClick={() => setLightboxIndex((i) => Math.min(filtered.length - 1, i + 1))}
                        aria-label="Next"
                        style={{
                          border: "1px solid var(--sky--lighter)", color: "var(--sky--lighter)",
                          cursor: "pointer", borderRadius: "100%", display: "flex",
                          justifyContent: "center", alignItems: "center",
                          width: "4rem", height: "4rem",
                          transition: "all 0.25s ease-in-out", background: "transparent",
                          opacity: lightboxIndex === filtered.length - 1 ? 0.2 : 1,
                          pointerEvents: lightboxIndex === filtered.length - 1 ? "none" : "auto",
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.color = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,0,0,0.2)"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.color = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
                      >
                        <i className="ph ph-caret-down" style={{ fontSize: "1.5rem" }} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      , document.body)}

      {/* ── Main Section ─────────────────────────────────────────────────── */}
      <section
        id="video-library-section"
        className="section w-full max-w-[100vw] overflow-hidden bg-[#FEF9F0]"
        style={{
          paddingTop: "3rem",
          paddingBottom: "4.5rem",
          backgroundColor: "#fef9f0",
        }}
      >
        <div className="max-w-360 mx-auto px-5 w-full">
          <div className="flex flex-col items-center gap-12">
            {/* Signage Title */}
            <div className="flex flex-col items-center overflow-visible cursor-pointer">
              <h2
                className="text-center uppercase "
                style={{
                  fontFamily: "superscore-xwide-open-vf, sans-serif",
                  fontSize: "clamp(1rem, 7.22vw, 104px)",
                  fontWeight: 600,
                  lineHeight: "100%",
                  color: "var(--brand--base)",
                  opacity: 1,
                  whiteSpace: "nowrap",
                }}
              >
                We Capture 
              </h2>
              <h2
                className="text-center uppercase"
                style={{
                  fontFamily: "superscore-xwide-open-vf, sans-serif",
                  fontSize: "clamp(1rem, 7.22vw, 104px)",
                  fontWeight: 600,
                  lineHeight: "100%",
                  color: "var(--brand--base)",
                  opacity: 1,
                }}
              >
                Attention
              </h2>
            </div>

            {/* Library Header */}
            <div className="text-center flex justify-center items-start max-w-187.5">
              <h3
                className="uppercase text-[#1a1a1a] text-2xl md:text-4xl lg:text-5xl"
                style={{
                  fontFamily: "univers-next-pro-condensed, sans-serif",
                  // fontSize: "3rem",
                  fontWeight: 900,
                  lineHeight: 0.9,
                  letterSpacing: "calc(-0.04 * 3rem)",
                  margin: 0,
                }}
              >
                Street interview ads have driven 
                <br /> 
                $100M+ in revenue <br />
                for consumer brands globally
              </h3>
            </div>
               {/* <p className="text-black">
              The internet is drowning in AI faces, recycled UGC, and influencers nobody trusts anymore. Audiences aren't just ignoring ads — they're allergic. Their thumb knows before their brain does.
              <br/> There's one thing AI can't fake and no studio can script: real human reactions, raw and unfiltered, from people who've never seen your product before.
              <br /> We take your product to the streets, find your exact demographic, and capture what no brief can manufacture: genuine human emotion. By the time your viewer realizes they're watching an ad, they're already invested in it.
            </p> */}
            <WhyCarousel items={WHY_ITEMS} />

            {/* Library Wrap */}
            <div className="w-full flex flex-col gap-12">
              {/* Filter */}
              <div
                className="rounded-lg border border-(--ink-light) bg-(--black--light) p-1"
              >
                <div className="flex flex-row items-center justify-between gap-2 w-full py-1 px-2 md:py-4 md:px-3">
                <Logo />
                <div className="">
                <CTABtn buttonsRef={buttonsRef} />
                </div>
                </div>
              </div>

              {/* Video Carousel */}
              <div className="relative">
                {filtered.length === 0 ? (
                  <div className="flex items-center justify-center py-20 text-(--ink--lighter) font-[Inter,sans-serif]">
                    No videos match the selected filters.
                  </div>
                ) : (
                  <VideoCarousel
                    videos={filtered}
                    onVideoClick={openLightbox}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
