"use client";

/*
 * Hero Section — converted from www.streettalk.com
 *
 * CSS facts from streettalk.webflow.shared.*.min.css:
 *   .section.hero        → bg: #050505 (#black--dark), height:100vh, min-height:900px (desktop)
 *                          height:auto, max-height:100vh (tablet ≤991px)
 *   .container-base      → max-width:1440px, px-16 (desktop) / px-5 (≤991px)
 *   .hero-container      → flex col, justify-start, align-stretch, height:100%, px-8
 *   .hero-meta           → absolute, top 0, mt-24 (6rem)
 *   .hero-meta.bottom    → absolute, bottom 0, mb-8 (2rem)
 *   .hero-meta-inner     → flex row, justify-between, items-start (hidden on tablet ≤991px)
 *   .text-xs             → 0.75rem, tracking: .02em
 *   .text-caps           → uppercase
 *   .text-white-pure     → color: white
 *   .hero-content        → position:relative, mt-[10.75rem] (desktop) / mt-32 (≤991px)
 *   .hero-video-wrapper  → aspect-ratio:9/16, opacity:0.3, max-width:350px, mx-auto, relative
 *   .hero-video-embed    → absolute inset-0, w-full h-full, object-cover
 *   .hero-video-mask-top / bottom → absolute, bg #050505, z-3, height:0 (animated by GSAP)
 *   .hero-content-inner  → absolute inset-0, flex col, items-center, justify-start, gap-8, text-center
 *                          (tablet: justify-end, items-center)
 *   .hero-heading-wrapper → flex col, items-center, gap-4, mt-[132px]
 *   .hero-text-top       → white, uppercase, nowrap, font: univers-next-pro-condensed (fallback sans-serif)
 *                          font-size: clamp(2rem, 7.778vw, 112px), fw:700, lh:80%, tracking:-4px
 *   .hero-text-bottom    → white, uppercase, font: superscore-xwide-open-vf (fallback sans-serif)
 *                          font-size: clamp(2rem, 7.778vw, 112px), fw:700, lh:110%, tracking:-5px
 *   .hero-subheading     → max-width:450px (hidden on tablet ≤991px)
 *   .hero-button-group   → flex row, gap-6
 *   .button              → border:3px solid #c0c0f2, bg:#4242d7, white, rounded-lg, px-6 py-4,
 *                          font-size:1rem, fw:500, hover: bg:#2828bd, border:#4242d7
 *   .icon-wrapper        → inline-flex, color:inherit
 *   .icon                → 1rem × 1rem, inline-flex, items-center
 *
 * Animation note:
 *   Original uses GSAP ScrollTrigger to animate hero-mask-top/bottom height 0→X%, and
 *   fade-in words via animationstart="hidden". Recreated with CSS @keyframes + IntersectionObserver.
 */

import React, { useEffect, useRef } from "react";
import CTABtn from "./CTABtn";

/* Load Adobe Typekit kit lcy5cih — chứa:
 *   univers-next-pro-condensed  (dùng cho hero-text-top)
 *   superscore-xwide-open-vf    (dùng cho hero-text-bottom — outline/open letterform)
 */
const TYPEKIT_SCRIPT = "https://use.typekit.net/lcy5cih.js";

export default function Hero() {
  const metaTopRef = useRef<HTMLDivElement>(null);
  const metaBottomRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  /* Load Typekit kit lcy5cih một lần */
  useEffect(() => {
    if (document.querySelector(`script[src="${TYPEKIT_SCRIPT}"]`)) return;
    const script = document.createElement("script");
    script.src = TYPEKIT_SCRIPT;
    script.onload = () => {
      try { (window as unknown as { Typekit: { load: () => void } }).Typekit.load(); } catch (_) {}
    };
    document.head.appendChild(script);
  }, []);

  /* Fade-in on mount (replicates animationstart="hidden" GSAP fade) */
  useEffect(() => {
    const els = [metaTopRef.current, metaBottomRef.current, headingRef.current, subRef.current, buttonsRef.current];
    const timers: ReturnType<typeof setTimeout>[] = [];
    els.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(12px)";
      el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
      timers.push(
        setTimeout(() => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }, 200 + i * 150)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    /*
     * .section.hero
     * bg: #050505 (--black--dark), height:100vh, min-height:900px (desktop)
     * tablet ≤991px: height:auto, max-height:100vh
     */
    <section className="relative bg-(--black--dark) h-[85vh] md:h-[95vh] md:max-h-250 max-w-360 mx-auto overflow-hidden">

      {/* ── hero-meta TOP (absolute, mt-24) ── hidden on tablet */}
      <div className="absolute inset-x-0 top-0 mt-24 z-10 max-[991px]:hidden">
        {/* container-base: max-w-[1440px], px-16 desktop / px-5 tablet */}
        <div className="w-full max-w-360 mx-auto px-16 max-[991px]:px-5">
          <div ref={metaTopRef} className="flex flex-row items-start justify-between">
            <p className="text-[0.75rem] leading-[1.2] tracking-[.02em] uppercase text-white m-0">
              CONVERSATION CREATIVE
            </p>
            <p className="text-[0.75rem] leading-[1.2] tracking-[.02em] uppercase text-white m-0">
              Real People. Real reactions. Real Results.
            </p>
          </div>
        </div>
      </div>

      {/* ── hero-container: flex col, height:100%, px-8 ── */}
      <div className="w-full mx-auto px-8 flex flex-col justify-start items-stretch h-full max-[991px]:px-5">

        {/* ── hero-content: relative, mt-[10.75rem] (desktop) / mt-32 (tablet) ── */}
        <div className="relative mt-43 max-[991px]:mt-32 max-[991px]:mb-16">

          {/* ── hero-video-wrapper: aspect 9/16, opacity-30, max-w-[350px], mx-auto ── */}
          <div className="relative aspect-9/16 opacity-30 w-auto max-w-150 mx-auto">

            {/* mask top: absolute, bg #050505, z-3, height 0 (GSAP animates) */}
            <div className="absolute inset-x-0 top-0 z-3 bg-(--black--dark) h-0" />

            {/* hero-video-embed: absolute inset-0, object-cover */}
            <div className="absolute inset-0 w-full h-full">
              <video
                playsInline
                muted
                autoPlay
                loop
                preload="metadata"
                className="w-full h-full object-cover"
                poster="https://cdn.prod.website-files.com/6912b0cdca70f42604770248/69792b280964fd185b6df35b_Klip%20Video%20Still%202026-01-27%200352pm.webp"
              >
                {/* WebM — Chrome/Firefox/Edge */}
                <source src="https://street-talk-media.b-cdn.net/Website%20Hero/hero-360.webm" type="video/webm" media="(max-width: 480px)" />
                <source src="https://street-talk-media.b-cdn.net/Website%20Hero/hero-540.webm" type="video/webm" media="(max-width: 768px)" />
                <source src="https://street-talk-media.b-cdn.net/Website%20Hero/hero-720.webm" type="video/webm" />
                {/* MP4 — Safari / iOS fallback */}
                <source src="https://street-talk-media.b-cdn.net/Website%20Hero/hero-360.mp4" type="video/mp4" media="(max-width: 480px)" />
                <source src="https://street-talk-media.b-cdn.net/Website%20Hero/hero-540.mp4" type="video/mp4" media="(max-width: 768px)" />
                <source src="https://street-talk-media.b-cdn.net/Website%20Hero/hero-720.mp4" type="video/mp4" />
              </video>
            </div>

            {/* mask bottom */}
            <div className="absolute inset-x-0 bottom-0 z-3 bg-(--black--dark) h-0" />
          </div>

          {/* ── hero-content-inner: absolute inset-0, flex col, center ──
               desktop: justify-start | tablet: justify-end */}
          <div className="absolute inset-0 flex flex-col items-center justify-start gap-8 text-center max-[991px]:justify-end max-[991px]:items-center">

            {/* hero-heading-wrapper: flex col, items-center, gap-4, mt-[132px] */}
            <div ref={headingRef} className="flex flex-col items-center gap-4 mt-33">

              {/* hero-heading */}
              <div>
                {/*
                 * .hero-text-top
                 * font-family: univers-next-pro-condensed, sans-serif  (từ Typekit lcy5cih)
                 * size: clamp(2rem, 7.778vw, 112px), fw:700, lh:80%, tracking:-4px, uppercase, nowrap
                 */}
                <h1
                  className="text-white uppercase whitespace-nowrap font-bold m-0"
                  style={{
                    fontFamily: "univers-next-pro-condensed, sans-serif",
                    fontSize: "clamp(2rem, 7.778vw, 112px)",
                    lineHeight: "80%",
                    letterSpacing: "-4px",
                  }}
                >
                  <span>Conversations</span>{" "}
                  <span>that</span>
                </h1>
                {/*
                 * .hero-text-bottom
                 * font-family: superscore-xwide-open-vf, sans-serif  (từ Typekit lcy5cih)
                 * Đây là open/outline variable font — glyph bản thân đã là chữ rỗng có viền
                 * CSS gốc: color: white — font tự render thành outline
                 * size: clamp(2rem, 7.778vw, 112px), fw:700, lh:110%, tracking:-5px, uppercase
                 */}
                <h1
                  className="text-white uppercase font-bold m-0"
                  style={{
                    fontFamily: "superscore-xwide-open-vf, sans-serif",
                    fontSize: "clamp(2rem, 7.778vw, 112px)",
                    lineHeight: "110%",
                    letterSpacing: "-5px",
                  }}
                >
                  convert
                </h1>
              </div>

              {/* hero-subheading: max-w-[450px], hidden on tablet */}
              <div ref={subRef} className="max-w-112.5 max-[991px]:hidden">
                <p
                  className="text-white m-0"
                  style={{ fontSize: "1.25rem", lineHeight: "1.2", letterSpacing: "calc(-0.01 * 1.25rem)" }}
                >
                  We cultivate and capture raw human reactions that transform into high-performing creatives
                </p>
              </div>
            </div>

            {/* hero-button-group: flex row, gap-6 */}
            <CTABtn 
              buttonsRef={buttonsRef}
            />
          </div>
        </div>
      </div>

      {/* ── hero-meta BOTTOM (absolute, bottom 0, mb-8) ── hidden on tablet */}
      <div className="absolute inset-x-0 bottom-0 mb-8 z-10 max-[991px]:hidden">
        <div className="w-full max-w-360 mx-auto px-16 max-[991px]:px-5">
          <div ref={metaBottomRef} className="flex flex-row items-start justify-between">
            <p className="text-[0.75rem] leading-[1.2] tracking-[.02em] uppercase text-white m-0">
              Real People. Real reactions. Real Results.
            </p>
            <p className="text-[0.75rem] leading-[1.2] tracking-[.02em] uppercase text-white m-0">
              CONVERSATION CREATIVE
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
