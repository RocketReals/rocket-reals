"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import CTABtn from "./CTABtn";

// ─── Shared Typography Helpers ───────────────────────────────────────────────

const PRIMARY_FONT = "univers-next-pro-condensed, sans-serif";

// display-s: font-primary, 2.5rem, lh 1.1, fw 900, ls -0.03em
const DISPLAY_S: React.CSSProperties = {
  fontFamily: PRIMARY_FONT,
  fontSize: "2.5rem",
  lineHeight: 1.1,
  fontWeight: 900,
  letterSpacing: "calc(-0.03 * 2.5rem)",
  margin: 0,
};

// display-2xs: font-primary, 1.75rem, lh 1, fw 900, ls -0.01em
const DISPLAY_2XS: React.CSSProperties = {
  fontFamily: PRIMARY_FONT,
  fontSize: "1.75rem",
  lineHeight: 1,
  fontWeight: 900,
  letterSpacing: "calc(-0.01 * 1.75rem)",
  margin: 0,
};

// text-m: font-secondary, 1rem, lh 1.2, fw 400
const TEXT_M: React.CSSProperties = {
  fontFamily: "Baloo 2, sans-serif",
  fontSize: "1rem",
  lineHeight: 1.2,
  fontWeight: 400,
  letterSpacing: "calc(-0.01 * 1rem)",
  margin: 0,
};

// text-l: font-secondary, 1.125rem, lh 1.2, fw 400
const TEXT_L: React.CSSProperties = {
  fontFamily: "Baloo 2, sans-serif",
  fontSize: "1.125rem",
  lineHeight: 1.2,
  fontWeight: 400,
  letterSpacing: "calc(-0.01 * 1.125rem)",
  margin: 0,
};

// ─── Logo Data ────────────────────────────────────────────────────────────────

const LOGOS = [
  { src: "/brand-logos/4Ps_large_On.png",  alt: "4Ps" },
  { src: "/brand-logos/eros_large_on.png",  alt: "Eros" },
  { src: "/brand-logos/Grab_large_off.png",  alt: "Grab" },
  { src: "/brand-logos/nwtg_large_off.png",  alt: "NWTG" },
];

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS = [
  {
    label: "Brief",
    description: "We learn your product, your audience, and your goals — then build a question framework designed to pull real, relatable human reactions out of strangers on the street.",
  },
  {
    label: "Shoot",
    description: "Your Product + Real Streets + @RocketYaz = Scroll Stopped.",
  },
  {
    label: "Scale",
    description: "Street-level content that earns attention organically and converts it paid. The top of your funnel, sorted.",
  },
];

// ─── Logo Marquee ─────────────────────────────────────────────────────────────

function LogoMarquee() {
  const listRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    // Clone items for seamless loop
    const items = Array.from(list.querySelectorAll<HTMLElement>(".logo-item"));
    items.forEach((item) => {
      const clone = item.cloneNode(true) as HTMLElement;
      list.appendChild(clone);
    });

    let totalWidth = 0;
    items.forEach((item) => {
      totalWidth += item.offsetWidth;
    });

    const animate = () => {
      posRef.current -= 0.5;
      if (Math.abs(posRef.current) >= totalWidth) posRef.current = 0;
      list.style.transform = `translateX(${posRef.current}px)`;
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <div className="relative overflow-hidden flex-1" style={{ maxHeight: "46px" }}>
      <div ref={listRef} className="flex items-center" style={{ willChange: "transform" }}>
        {LOGOS.map((logo, i) => (
          <div
            key={i}
            className="logo-item flex items-center justify-center shrink-0 px-6"
            style={{ minHeight: "40px" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo.src}
              alt={logo.alt}
              loading={i < 6 ? "eager" : "lazy"}
              style={{
                objectFit: "contain",
                minWidth: "75px",
                minHeight: "30px",
                maxHeight: "40px",
                pointerEvents: "none",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Process() {
    const buttonsRef = useRef<HTMLDivElement>(null);
  
  return (
    <section
      className="relative overflow-hidden w-full bg-white"
      style={{ paddingTop: "5rem", paddingBottom: "5rem" }}
    >
      {/* Background accent */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://cdn.prod.website-files.com/6912b0cdca70f42604770248/6913ae31c56e11f5e3d42572_ProcessBG.svg"
        loading="lazy"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          zIndex: 0,
          width: "1440px",
          maxWidth: "none",
          top: "300px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <div className="max-w-360 mx-auto px-5 w-full">
        <div className="relative flex flex-col items-center gap-4" style={{ zIndex: 1 }}>
          {/* Signage Title */}
          <div className="flex flex-col overflow-visible">
            <h2
              className="text-center uppercase "
              style={{
                fontSize: "clamp(2rem, 7.22vw, 104px)",
                fontFamily: "superscore-xwide-open-vf, sans-serif",
                fontWeight: 500,
                lineHeight: "100%",
                color: "var(--brand--base)",
                opacity: 1,
                whiteSpace: "nowrap",
              }}
            >
              The Rocket 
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
               Reals Formula
            </h2>
          </div>

          {/* Simple Heading */}
          <div className="flex flex-col items-center text-center gap-2 text-4xl max-w-xl my-10 md:my-20" 

          >
            <h3 
            className="text-[#1a1a1a] uppercase"
            style={{ ...DISPLAY_S, 
              fontFamily: "univers-next-pro-condensed, sans-serif",
                  fontSize: "3rem",
                  fontWeight: 900,
                  lineHeight: 0.9,
                  letterSpacing: "calc(-0.04 * 3rem)",
                  margin: 0,
              }}>
              Real strangers.  <br />Real reactions. Real ROAS.
            </h3>
            {/* <p style={{ ...TEXT_L, color: "#333" }}>
              No AI, no scripts, no paid actors. <br />Our hosts. Your products. Authentic reactions.
            </p> */}
          </div>

          {/* Process Blocks Grid */}
          <div
            className="flex flex-col md:flex-row w-full max-w-420"
            style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}
          >
            {STEPS.map((step, i) => (
              <div
                key={step.label}
                className="flex-1 flex rounded-lg h-60"
                style={{ backgroundColor: "#242424", padding: "8px" }}
              >
                <div
                  className="flex flex-col gap-2 rounded-lg w-full"
                  style={{
                    border: "1px solid #4d4d4d",
                    backgroundColor: "#1a1a1a",
                    padding: "1rem 1rem 2rem",
                  }}
                >
                  {/* Circle number */}

                  {/* Text */}
                  <div className="mt-auto flex flex-col gap-2">
                    <div className="flex items-center gap-1.5">
                      <h4 style={{ ...DISPLAY_2XS, color: "white" }}>We</h4>
                      <h4
                        style={{
                          ...DISPLAY_2XS,
                          backgroundColor: "#333",
                          color: "var(--brand--base)",
                          borderRadius: "8px",
                          padding: "4px 8px",
                        }}
                      >
                        {step.label}
                      </h4>
                    </div>
                    <p style={{ ...TEXT_M, color: "#ccc" }}>{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Logo Bar */}
          <div
            className="w-full rounded-lg flex items-center justify-between gap-4"
            style={{
              backgroundColor: "#1a1a1a",
              padding: "1rem",
            }}
          >
            <LogoMarquee />
            <div className="shrink-0">
              <CTABtn buttonsRef={buttonsRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
