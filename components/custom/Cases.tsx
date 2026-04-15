"use client";

import { useRef, useState } from "react";
import CTABtn from "./CTABtn";

// ─── Typography constants ─────────────────────────────────────────────────────

const PRIMARY_FONT = "univers-next-pro-condensed, sans-serif";

const DISPLAY_S: React.CSSProperties = {
  fontFamily: PRIMARY_FONT,
  fontSize: "2.5rem",
  lineHeight: 1.1,
  fontWeight: 900,
  letterSpacing: "calc(-0.03 * 2.5rem)",
  margin: 0,
};

const DISPLAY_2XS: React.CSSProperties = {
  fontFamily: PRIMARY_FONT,
  fontSize: "1.75rem",
  lineHeight: 1,
  fontWeight: 900,
  letterSpacing: "calc(-0.01 * 1.75rem)",
  margin: 0,
};

const TEXT_L: React.CSSProperties = {
  fontFamily: "Baloo 2, sans-serif",
  fontSize: "1.125rem",
  lineHeight: 1.2,
  fontWeight: 400,
  margin: 0,
};

// ─── Quote SVG Icon ───────────────────────────────────────────────────────────

function QuoteIcon() {
  return (
    <svg width="63" height="43" viewBox="0 0 63 43" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_d_128_521)">
        <path d="M47.0559 0.000231743H54.1399C55.3052 0.000231743 56.1332 0.276232 56.6239 0.828232C57.1759 1.3189 57.4519 2.1469 57.4519 3.31223V6.99223C57.4519 8.15757 57.1759 9.01623 56.6239 9.56823C56.1332 10.0589 55.3052 10.3042 54.1399 10.3042H47.7919C46.9945 10.3042 46.3812 10.5496 45.9519 11.0402C45.5225 11.4696 45.3079 12.0829 45.3079 12.8802V14.2602H55.3359C56.5012 14.2602 57.3292 14.5362 57.8199 15.0882C58.3719 15.5789 58.6479 16.4069 58.6479 17.5722V31.1882C58.6479 32.3536 58.3719 33.2122 57.8199 33.7642C57.3292 34.2549 56.5012 34.5002 55.3359 34.5002H36.7519C35.5865 34.5002 34.7279 34.2549 34.1759 33.7642C33.6852 33.2122 33.4399 32.3536 33.4399 31.1882V13.8922C33.4399 9.2309 34.6665 5.76556 37.1199 3.49623C39.6345 1.16556 42.9465 0.000231743 47.0559 0.000231743ZM17.6159 0.000231743H24.6999C25.8652 0.000231743 26.6932 0.276232 27.1839 0.828232C27.7359 1.3189 28.0119 2.1469 28.0119 3.31223V6.99223C28.0119 8.15757 27.7359 9.01623 27.1839 9.56823C26.6932 10.0589 25.8652 10.3042 24.6999 10.3042H18.3519C17.5545 10.3042 16.9412 10.5496 16.5119 11.0402C16.0825 11.4696 15.8679 12.0829 15.8679 12.8802V14.2602H25.8959C27.0612 14.2602 27.8892 14.5362 28.3799 15.0882C28.9319 15.5789 29.2079 16.4069 29.2079 17.5722V31.1882C29.2079 32.3536 28.9319 33.2122 28.3799 33.7642C27.8892 34.2549 27.0612 34.5002 25.8959 34.5002H7.31186C6.14653 34.5002 5.28786 34.2549 4.73586 33.7642C4.2452 33.2122 3.99986 32.3536 3.99986 31.1882V13.8922C3.99986 9.2309 5.22653 5.76556 7.67986 3.49623C10.1945 1.16556 13.5065 0.000231743 17.6159 0.000231743ZM39.8799 24.8402H52.2079V23.9202H40.7999V13.8922C40.7999 11.4389 41.4439 9.5989 42.7319 8.37223C44.0199 7.08423 45.7679 6.44023 47.9759 6.44023H52.2079V5.52023H47.9759C45.5225 5.52023 43.5599 6.22557 42.0879 7.63623C40.6159 8.98557 39.8799 11.0709 39.8799 13.8922V24.8402ZM10.4399 24.8402H22.7679V23.9202H11.3599V13.8922C11.3599 11.4389 12.0039 9.5989 13.2919 8.37223C14.5799 7.08423 16.3279 6.44023 18.5359 6.44023H22.7679V5.52023H18.5359C16.0825 5.52023 14.1199 6.22557 12.6479 7.63623C11.1759 8.98557 10.4399 11.0709 10.4399 13.8922V24.8402Z" fill="#59DD96" />
      </g>
      <defs>
        <filter id="filter0_d_128_521" x="0" y="0" width="62.6479" height="42.5" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_128_521" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_128_521" result="shape" />
        </filter>
      </defs>
    </svg>
  );
}

// ─── Cases Data ───────────────────────────────────────────────────────────────

const CASES = [
  {
    slug: "4ps-rocket-reels",
    brand: "4Ps",
    logoOff: "/brand-logos/4Ps_large_off.png",
    logoOn:  "/brand-logos/4Ps_large_On.png",
    quote:
      "I've found the RocketReals videos best utilized to get people to stop the scroll, engage, and actually watch our videos. Other ad set follow up with a strong offer and CTA. While they have full funnel effects, no other creative we've tested has as high of an impact on the middle of the funnel.",
    metrics: [
      { value: "2X", label: "6-second view rate of any other video." },
      { value: "+50%", label: "higher hook rate than other brand videos." },
    ],
  },
  {
    slug: "eros-rocket-reels",
    brand: "Eros",
    logoOff: "/brand-logos/eros_large_off.png",
    logoOn:  "/brand-logos/eros_large_on.png",
    quote:
      "Prior to RocketReals, we had not found a winning creative for what was a brand new business. RocketReals' creative helped us go from 0 to 1, effectively establishing product market fit.",
    metrics: [
      { value: "2X", label: "6-second view rate of any other video." },
      { value: "+50%", label: "higher hook rate than other brand videos." },
    ],
  },
  {
    slug: "grab-rocket-reels",
    brand: "Grab",
    logoOff: "/brand-logos/Grab_large_off.png",
    logoOn:  "/brand-logos/Grab_large_on.png",
    quote:
      "We are yet to find any better form of creative to truly convey our differentiators to our target audience. RocketReals has been the best creative agency I've personally ever worked with.",
    metrics: [
      { value: "2X", label: "6-second view rate of any other video." },
      { value: "+50%", label: "higher hook rate than other brand videos." },
    ],
  },
  {
    slug: "nwtg-rocket-reels",
    brand: "NWTG",
    logoOff: "/brand-logos/nwtg_large_off.png",
    logoOn:  "/brand-logos/nwtg_large_on.png",
    quote:
      "I've found the RocketReals videos best utilized to get people to stop the scroll, engage, and actually watch our videos. Other ad set follow up with a strong offer and CTA. While they have full funnel effects, no other creative we've tested has as high of an impact on the middle of the funnel.",
    metrics: [
      { value: "2X", label: "6-second view rate of any other video." },
      { value: "+50%", label: "higher hook rate than other brand videos." },
    ],
  },
];

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Cases() {
  const buttonsRef = useRef<HTMLDivElement>(null);
  const [activeSlug, setActiveSlug] = useState(CASES[0].slug);
  const active = CASES.find((c) => c.slug === activeSlug) ?? CASES[0];

  return (
    <section
      className="relative w-full"
      style={{ paddingTop: "3rem", paddingBottom: "4.5rem", backgroundColor: "white" }}
    >
      <div className="max-w-7xl mx-auto px-5 w-full">
        <div className="flex flex-col gap-12">

          {/* Signage Title */}
          <div className="flex flex-col items-center overflow-visible">
            <h2
              className="text-center uppercase"
              style={{
                fontFamily: "superscore-xwide-open-vf, sans-serif",
                fontSize: "clamp(2rem, 7.22vw, 104px)",
                fontWeight: 600,
                lineHeight: "100%",
                color: "var(--brand--base)",
                opacity: 1,
              }}
            >
              Client
            </h2>
            <h2
              className="text-center uppercase"
              style={{
                fontFamily: "superscore-xwide-open-vf, sans-serif",
                fontSize: "clamp(2rem, 7.22vw, 104px)",
                fontWeight: 600,
                lineHeight: "100%",
                color: "var(--brand--base)",
                opacity: 1,
              }}
            >
              Stories
            </h2>
          </div>

          {/* Cases Card */}
          <div
            className="rounded-2xl w-full overflow-hidden"
            style={{ backgroundColor: "#0d0d0f" }}
          >
            <div className="flex flex-col gap-0">

              {/* Navigation — brand filter buttons */}
              <div
                className="flex flex-col md:flex-row items-center gap-1 px-6 py-4"
                style={{ borderBottom: "1px solid #333" }}
              >
                {CASES.map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => setActiveSlug(c.slug)}
                    className="flex items-center justify-center px-4 py-4 rounded-lg transition-all w-full bg-(--color-ink-base)"
                    style={{
                      border: activeSlug === c.slug ? "1px solid #4d4d4d" : "1px solid transparent",
                      cursor: "pointer",
                    }}
                    aria-label={c.brand}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeSlug === c.slug ? c.logoOn : c.logoOff}
                      alt={c.brand}
                      loading="lazy"
                      style={{
                        height: "28px",
                        width: "auto",
                        maxWidth: "100px",
                        objectFit: "contain",
                        transition: "opacity 0.2s ease",
                      }}
                    />
                  </button>
                ))}

                {/* Book Your Call CTA */}
                <div className="hidden md:flex justify-center items-center w-full px-0 py-4 bg-(--color-ink-base) h-[54px] rounded-md">
                  <CTABtn
                    buttonsRef={buttonsRef}
                  />
                </div>
              </div>

              {/* Active Case Content */}
              <div className="p-8 flex flex-col gap-8">
                {/* <div className="bg-(--ink--light) w-20 h-20 p-5 rounded-full ">
                  <QuoteIcon />
                </div> */}
                {/* <p
                  style={{
                    ...TEXT_L,
                    color: "white",
                    fontSize: "1.5rem",
                    lineHeight: 1.3,
                  }}
                >
                  {active.quote}
                </p> */}

                {/* Metrics */}
                <div className="flex flex-wrap gap-8">
                  {active.metrics.map((m) => (
                    <div key={m.value} className="flex flex-col gap-1">
                      <h3 style={{ ...DISPLAY_S, color: "var(--brand--lighter)" }}>{m.value}</h3>
                      <p
                        style={{
                          fontFamily: "Baloo 2, sans-serif",
                          fontSize: "1rem",
                          lineHeight: 1.2,
                          color: "#ccc",
                          margin: 0,
                        }}
                      >
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
