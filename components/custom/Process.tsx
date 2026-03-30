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
  fontFamily: "univers-next-pro, sans-serif",
  fontSize: "1rem",
  lineHeight: 1.2,
  fontWeight: 400,
  letterSpacing: "calc(-0.01 * 1rem)",
  margin: 0,
};

// text-l: font-secondary, 1.125rem, lh 1.2, fw 400
const TEXT_L: React.CSSProperties = {
  fontFamily: "univers-next-pro, sans-serif",
  fontSize: "1.125rem",
  lineHeight: 1.2,
  fontWeight: 400,
  letterSpacing: "calc(-0.01 * 1.125rem)",
  margin: 0,
};

// ─── Logo Data ────────────────────────────────────────────────────────────────

const LOGOS = [
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69c4063543e4dcb6676235e2_hexclad%20logo.webp", alt: "hexclad" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69c405786960aa38077911d9_DSC%20logo.webp", alt: "dollar-shave-club" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a48428e516ee0faeeba_LemonPerf.webp", alt: "lemon-perfect" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a4f9f20b4ecee6ce22a_Il.webp", alt: "il-makiage" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69c4070ecf974f34a9b5eb82_Dr._Squatch_Horizontal.svg", alt: "dr-squatch" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/691e0fb2a9b7dae665490473_LOUISE%20CARTER%20LOGO.avif", alt: "louise-carter" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/691e0c8fa7addd08fb237b92_NOBS%20logo.avif", alt: "nobs" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a6c2dd4226046227823_Settle.webp", alt: "settlemate" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a71de4c85ad3e6e204c_Prize.webp", alt: "prize-picks" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a76973ce7d2e06532ab_Ridge.webp", alt: "ridge" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a7b152a1a2cc1e5c8d9_Nero.webp", alt: "nero" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a8240a80034add007a0_Mizzen.webp", alt: "mizzen" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a8717f543b0fa4a0641_Mikes.webp", alt: "mikes-hot" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a8c8ad6395917ed1db9_Masa.webp", alt: "masa" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a91ef44c8473d2f41dd_Gruns.webp", alt: "gruns" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a95ec2980386a32818a_Freebird.webp", alt: "freebird" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792a9a561eef0e335013d5_Flux.webp", alt: "flux" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792aecbe30769334e5775d_Factor.webp", alt: "factor-meals" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/691b91492fce42b540f8d970_Craftd.webp", alt: "craftd" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792ae572817648ce8000db_Carnivore.webp", alt: "carnivore" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/69792adfc2f4c8842a038260_Cal.webp", alt: "cal-ai" },
  { src: "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/691b911e27e2b48024615b6b_Brez.webp", alt: "brez" },
];

// ─── Steps ────────────────────────────────────────────────────────────────────

const STEPS = [
  {
    label: "Brief",
    description: "Your dedicated Creative Strategist develops concepts unique to your ad library.",
  },
  {
    label: "Shoot",
    description: "Our Videographers and Hosts capture raw responses that stop the scroll.",
  },
  {
    label: "Scale",
    description: "Your fresh content and diverse concepts feed the ad algorithm, driving new customer acquisition.",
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
                filter: "brightness(0%) invert() grayscale(100000%)",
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
          <div className="flex flex-col gap-2 md:gap-16 overflow-visible">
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
              How we <span className="hidden md:inline">do it</span>
            </h2>
            <h2
              className="text-center uppercase md:hidden"
              style={{
                fontFamily: "superscore-xwide-open-vf, sans-serif",
                fontSize: "clamp(2rem, 7.22vw, 104px)",
                fontWeight: 500,
                lineHeight: "100%",
                color: "var(--brand--base)",
                opacity: 1,
              }}
            >
               do it
            </h2>
          </div>

          {/* Simple Heading */}
          <div className="flex flex-col items-center text-center gap-2 text-4xl max-w-xl my-10 md:my-20" 

          >
            <h3 
            className="text-[#1a1a1a]"
            style={{ ...DISPLAY_S, 
              fontFamily: "univers-next-pro-condensed, sans-serif",
                  fontSize: "3rem",
                  fontWeight: 900,
                  lineHeight: 0.9,
                  letterSpacing: "calc(-0.04 * 3rem)",
                  margin: 0,
              }}>
              WE INVENTED <br />CONVERSATION CREATIVE
            </h3>
            <p style={{ ...TEXT_L, color: "#333" }}>
              No AI, no scripts, no paid actors. <br />Our hosts. Your products. Authentic reactions.
            </p>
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
