"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import CTABtn from "./CTABtn";
import { VideoItem } from "@/types";
import { VideoCarousel } from "./carousels/VideoCarousel";

// ─── Types ───────────────────────────────────────────────────────────────────



// ─── Data ────────────────────────────────────────────────────────────────────

const VIDEOS: VideoItem[] = [
  {
    id: "masa",
    src: "https://street-talk-media.b-cdn.net/ST/Masa_Video1.mp4",
    category: "food-beverage",
    demo: "neutral",
    location: "new-york-city",
  },
  {
    id: "portland-leather-goods",
    src: "https://street-talk-media.b-cdn.net/ST/PortlandLeather_Angle2_Video4.mp4",
    category: "apparel-accessories-tnesn",
    demo: "female",
    location: "new-york-city",
  },
  {
    id: "larineco",
    src: "https://street-talk-media.b-cdn.net/ST/Larine_Angle2_Video5.mp4",
    category: "health-beauty",
    demo: "neutral",
    location: "new-york-city",
  },
  {
    id: "moonbrew",
    src: "https://street-talk-media.b-cdn.net/ST/MoonBrew_Video5.mp4",
    category: "nutritional-supplements",
    demo: "neutral",
    location: "new-york-city",
  },
  {
    id: "nobl-travel",
    src: "https://street-talk-media.b-cdn.net/ST/NoblTravel_Video2%20(1).mp4",
    category: "apparel-accessories-tnesn",
    demo: "neutral",
    location: "new-york-city",
  },
//   {
//     id: "carnivore-snax",
//     src: "https://street-talk-media.b-cdn.net/ST/CarnivoreSnax_Video11.mp4",
//     category: "food-beverage",
//     demo: "male",
//     location: "new-york-city",
//   },
//   {
//     id: "mika-sammy",
//     src: "https://street-talk-media.b-cdn.net/ST/Mika%26Sammy_Video10.mp4",
//     category: "pet",
//     demo: "neutral",
//     location: "new-york-city",
//   },
//   {
//     id: "peaksnpaws",
//     src: "https://street-talk-media.b-cdn.net/ST/peaksNpaws_Angle1_Video7.mp4",
//     category: "pet",
//     demo: "neutral",
//     location: "new-york-city",
//   },
//   {
//     id: "replit",
//     src: "https://street-talk-media.b-cdn.net/ST/Replit_Angle1_Video2.mp4",
//     category: "consumer-apps-services-jyznn",
//     demo: "neutral",
//     location: "new-york-city",
//   },
//   {
//     id: "speak",
//     src: "https://street-talk-media.b-cdn.net/ST/Speak_Video10.mp4",
//     category: "consumer-apps-services-jyznn",
//     demo: "neutral",
//     location: "miami",
//   },
];

const CATEGORY_OPTIONS = [
  { value: "apparel-accessories-tnesn", label: "Apparel & Accessories" },
  { value: "cpg", label: "CPG" },
  { value: "consumer-apps-services-jyznn", label: "Consumer Apps & Services" },
  { value: "food-beverage", label: "Food & Beverage" },
  { value: "health-beauty", label: "Health & Beauty" },
  { value: "nutritional-supplements", label: "Nutritional Supplements" },
  { value: "pet", label: "Pet" },
];

const LOCATION_OPTIONS = [
  { value: "atlanta", label: "Atlanta" },
  { value: "miami", label: "Miami" },
  { value: "new-york-city", label: "New York City" },
];

const DEMO_OPTIONS = [
  { value: "neutral", label: "Neutral" },
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
];

// ─── Filter Dropdown ─────────────────────────────────────────────────────────

interface FilterDropdownProps {
  label: string;
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (val: string) => void;
  onClear: () => void;
}

function FilterDropdown({
  label,
  options,
  selected,
  onSelect,
  onClear,
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedLabel = options.find((o) => o.value === selected)?.label ?? label;
  const hasFilter = !!selected;

  return (
    <div ref={ref} className="relative m-0">
      {/* Toggle */}
      <div
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-start gap-2 h-10 px-3 rounded-lg cursor-pointer font-[Inter,sans-serif] text-sm font-medium leading-none transition-colors duration-300 ease-out border-[3px] hover:bg-[#333]"
        style={{
          backgroundColor: "var(--ink--base)",
          color: "var(--sky--light)",
          borderColor: hasFilter ? "var(--brand--lighter)" : "transparent",
        }}
      >
        <span>{selectedLabel}</span>
        {hasFilter ? (
          <span
            onClick={(e) => {
              e.stopPropagation();
              onClear();
              setOpen(false);
            }}
            className="flex items-center justify-center text-white"
          >
            <i className="ph-fill ph-x-circle text-base" />
          </span>
        ) : (
          <span className="flex items-center justify-center text-white">
            <i className="ph ph-caret-down text-base" />
          </span>
        )}
      </div>

      {/* Dropdown list */}
      {open && (
        <nav className="absolute top-full left-0 pt-1 z-50">
          <div className="bg-[#242424] rounded-lg p-2">
            {options.map((opt) => (
              <label
                key={opt.value}
                className={[
                  "flex items-center gap-2 px-3 py-3 rounded-lg cursor-pointer",
                  "text-[#ccc] font-[Inter,sans-serif] text-base font-medium leading-none",
                  "whitespace-nowrap transition-colors duration-300 ease-out",
                  "hover:bg-[#333]",
                  selected === opt.value ? "bg-[#333]" : "",
                ].join(" ")}
              >
                <input
                  type="radio"
                  name={label}
                  value={opt.value}
                  checked={selected === opt.value}
                  onChange={() => {
                    onSelect(opt.value);
                    setOpen(false);
                  }}
                  className="hidden"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}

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

  const lightboxVideoRef = useRef<HTMLVideoElement>(null);

  // Filtered videos
  const filtered = VIDEOS.filter((v) => {
    if (categoryFilter && v.category !== categoryFilter) return false;
    if (locationFilter && v.location !== locationFilter) return false;
    if (demoFilter && v.demo !== demoFilter) return false;
    return true;
  });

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

  // Load video when lightbox index changes
  useEffect(() => {
    if (!lightboxOpen) return;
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
  }, [lightboxOpen, lightboxIndex, filtered]);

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
      {/* ── Lightbox ────────────────────────────────────────────────────── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-99999 w-screen h-screen max-w-full max-h-screen overflow-hidden flex flex-col"
          style={{ backgroundColor: "#0d0d0f", padding: "5vh 20px 12px" }}
        >
          <section className="w-full h-full flex flex-col">
            <div className="relative h-full flex flex-col max-w-125 mx-auto w-full">
              {/* Texts (ESC / arrows hint) */}
              <div
                className="absolute top-0 left-0 right-0 flex justify-between items-center max-w-125 mx-auto"
                style={{ marginTop: "-3.5vh" }}
              >
                <p
                  className="uppercase relative"
                  style={{
                    color: "#e5e5e5",
                    letterSpacing: "-0.01rem",
                    fontSize: "1.8vh",
                  }}
                >
                  ESCape to close
                </p>
                <p
                  className="uppercase relative"
                  style={{
                    color: "#e5e5e5",
                    letterSpacing: "-0.01rem",
                    fontSize: "1.8vh",
                  }}
                >
                  ⬆ and ⬇ to browse
                </p>
              </div>

              {/* Video frame */}
              <div className="aspect-9/16 bg-black rounded-2xl w-full max-w-125 mx-auto h-full max-h-full overflow-visible relative">
                <div className="w-full h-full relative overflow-visible">
                  <div className="w-full h-full relative">
                    <div className="absolute inset-0">
                      <video
                        ref={lightboxVideoRef}
                        playsInline
                        loop
                        className="w-full h-full"
                        style={{ objectFit: "contain" }}
                      >
                        <source src="" type="video/mp4" />
                      </video>
                    </div>
                  </div>
                </div>

                {/* CTA overlay bottom */}
                <div className="absolute bottom-0 left-0 right-0 z-9 p-2 pb-2">
                  <a
                    href="#"
                    className="flex items-center justify-center gap-2 px-4 h-10 rounded-lg w-full"
                    style={{
                      border: "3px solid var(--brand--lightest)",
                      backgroundColor: "var(--brand--base)",
                      color: "white",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                    }}
                    onClick={(e) => e.preventDefault()}
                  >
                    <span>Book Your Call</span>
                    <i className="ph ph-calendar-blank text-base" />
                  </a>
                </div>
              </div>

              {/* Nav buttons (right side) */}
              <div
                className="absolute flex flex-col gap-3 items-center"
                style={{
                  right: "-6rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  margin: "auto 0",
                }}
              >
                {/* Prev */}
                <button
                  onClick={() =>
                    setLightboxIndex((i) => Math.max(0, i - 1))
                  }
                  disabled={lightboxIndex === 0}
                  aria-label="Previous slide"
                  className="flex items-center justify-center w-16 h-16 rounded-full border cursor-pointer transition-all duration-300 ease-in-out"
                  style={{
                    borderColor: "var(--sky--lighter)",
                    color: "var(--sky--lighter)",
                    opacity: lightboxIndex === 0 ? 0.2 : 1,
                    pointerEvents: lightboxIndex === 0 ? "none" : "auto",
                  }}
                  onMouseEnter={e => { if (lightboxIndex !== 0) { (e.currentTarget as HTMLElement).style.borderColor = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.color = "var(--brand--light)"; } }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.color = "var(--sky--lighter)"; }}
                >
                  <i className="ph ph-caret-up text-2xl" />
                </button>

                {/* Close */}
                <button
                  onClick={closeLightbox}
                  aria-label="Close"
                  className="flex items-center justify-center w-10 h-10 rounded-full border cursor-pointer transition-all duration-300 ease-in-out"
                  style={{ borderColor: "var(--sky--lighter)", color: "var(--sky--lighter)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.color = "var(--brand--light)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.color = "var(--sky--lighter)"; }}
                >
                  <i className="ph ph-x text-xl" />
                </button>

                {/* Next */}
                <button
                  onClick={() =>
                    setLightboxIndex((i) =>
                      Math.min(filtered.length - 1, i + 1)
                    )
                  }
                  disabled={lightboxIndex === filtered.length - 1}
                  aria-label="Next slide"
                  className="flex items-center justify-center w-16 h-16 rounded-full border cursor-pointer transition-all duration-300 ease-in-out"
                  style={{
                    borderColor: "var(--sky--lighter)",
                    color: "var(--sky--lighter)",
                    opacity: lightboxIndex === filtered.length - 1 ? 0.2 : 1,
                    pointerEvents: lightboxIndex === filtered.length - 1 ? "none" : "auto",
                  }}
                  onMouseEnter={e => { if (lightboxIndex !== filtered.length - 1) { (e.currentTarget as HTMLElement).style.borderColor = "var(--brand--light)"; (e.currentTarget as HTMLElement).style.color = "var(--brand--light)"; } }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--sky--lighter)"; (e.currentTarget as HTMLElement).style.color = "var(--sky--lighter)"; }}
                >
                  <i className="ph ph-caret-down text-2xl" />
                </button>
              </div>
            </div>
          </section>

          {/* Mute toggle */}
          {showMute && (
            <div
              className="fixed bottom-0 left-1/2 -translate-x-1/2 z-1001 transition-[margin-bottom] duration-200"
              style={{
                transitionTimingFunction: "cubic-bezier(.626,.163,.351,.923)",
                marginBottom: showMute ? "1rem" : "-200px",
              }}
            >
              <button
                onClick={() => setMuted((m) => !m)}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-[#242424] overflow-hidden">
                  <i
                    className={`${muted ? "ph ph-speaker-simple-slash" : "ph ph-speaker-simple-high"} text-xl`}
                  />
                </div>
                <p
                  className="text-white text-center font-[Inter,sans-serif] text-sm font-medium"
                  style={{ lineHeight: "80%" }}
                >
                  {muted ? "Unmute" : "Mute"}
                </p>
              </button>
            </div>
          )}
        </div>
      )}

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
            <div className="flex flex-col items-center overflow-visible">
              <h2
                className="text-center uppercase"
                style={{
                  fontFamily: "superscore-xwide-open-vf, sans-serif",
                  fontSize: "clamp(2rem, 7.22vw, 104px)",
                  fontWeight: 500,
                  lineHeight: "100%",
                  color: "var(--brand--base)",
                  opacity: 1,
                  whiteSpace: "nowrap",
                }}
              >
                Captured
              </h2>
              <h2
                className="text-center uppercase"
                style={{
                  fontFamily: "superscore-xwide-open-vf, sans-serif",
                  fontSize: "clamp(2rem, 7.22vw, 104px)",
                  fontWeight: 500,
                  lineHeight: "100%",
                  color: "var(--brand--base)",
                  opacity: 1,
                }}
              >
                Content
              </h2>
            </div>

            {/* Library Header */}
            <div className="text-center flex justify-center items-start max-w-187.5">
              <h3
                className="uppercase text-[#1a1a1a] text-3xl md:text-5xl"
                style={{
                  fontFamily: "univers-next-pro-condensed, sans-serif",
                  // fontSize: "3rem",
                  fontWeight: 900,
                  lineHeight: 0.9,
                  letterSpacing: "calc(-0.04 * 3rem)",
                  margin: 0,
                }}
              >
                $100M+ IN REVENUE DRIVEN <br />
                FOR CONSUMER BRANDS
              </h3>
            </div>

            {/* Library Wrap */}
            <div className="w-full flex flex-col gap-12">
              {/* Filter */}
              <div
                className="rounded-lg border border-(--ink-light) bg-(--black--light) p-1"
              >
                <div className="flex flex-row items-center justify-between gap-2 w-full px-2">
                <Logo />
                <CTABtn buttonsRef={buttonsRef} />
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
