"use client";

import { useRef } from "react";
import CTABtn from "./CTABtn";

// ─── Typography constants (shared) ───────────────────────────────────────────

const PRIMARY_FONT = "univers-next-pro-condensed, sans-serif";

const DISPLAY_M: React.CSSProperties = {
  fontFamily: PRIMARY_FONT,
  fontSize: "3rem",
  lineHeight: 0.9,
  fontWeight: 900,
  letterSpacing: "calc(-0.04 * 3rem)",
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
  fontFamily: "univers-next-pro, sans-serif",
  fontSize: "1.125rem",
  lineHeight: 1.2,
  fontWeight: 400,
  margin: 0,
};

const TEXT_M: React.CSSProperties = {
  fontFamily: "univers-next-pro, sans-serif",
  fontSize: "1rem",
  lineHeight: 1.2,
  fontWeight: 400,
  margin: 0,
};

// ─── Creative Cards Data ──────────────────────────────────────────────────────

const CREATIVE_CARDS = [
  {
    title: "Builds Trust",
    body: (
      <>
        Your audience <strong>vicariously experiences</strong> your product as our hosts{" "}
        <strong>educate and entertain</strong>.
      </>
    ),
    image: {
      src: "https://cdn.prod.website-files.com/6912b0cdca70f42604770248/6936f1b07d73a30434267b28_BuildsTrust.webp",
      alt: "A young man in shorts and a t-shirt holds a microphone towards a man wearing a black hat, sunglasses, and a neon orange jacket in a park setting with autumn trees.",
    },
  },
  {
    title: "Creates Curiosity",
    body: (
      <>
        By the time your video ends, your audience has all but tasted, smelled, or felt your product. Now
        it&apos;s their turn IRL.
      </>
    ),
    image: {
      src: "https://cdn.prod.website-files.com/6912b0cdca70f42604770248/6936f1b0a18da2253c0ab452_CreatesCuriosity.webp",
      alt: "Man in blue shirt interviews another man wrapped in a teal fabric standing near a fountain with buildings in the background.",
    },
  },
  {
    title: "Drives Conversion",
    body: (
      <>
        Our Conversation Creative has <strong>full funnel effects.</strong> In one short video we turn
        unaware audiences into aware audiences, drive unparalleled consideration, and finish strong with a
        call-to-action that drives conversion.
      </>
    ),
    image: {
      src: "https://cdn.prod.website-files.com/6912b0cdca70f42604770248/6936f152a459e3cdc2813fd3_BEFAFE10-845A-40D2-A7BC-6C8A19D8AE99.webp",
      alt: "Smiling man in a white shirt holding a tube of Liverfresh whitening toothpaste and a toothbrush near a fountain in a sunny park.",
    },
  },
];

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Creative() {
    const buttonsRef = useRef<HTMLDivElement>(null);
  
  return (
    <section
      className="relative w-full"
      style={{
        paddingTop: "3rem",
        paddingBottom: "4.5rem",
        backgroundColor: "#0d0d0f",
      }}
    >
      <div className="max-w-360 mx-auto px-5 w-full">
        <div className="flex flex-col items-center gap-14">
          {/* Signage Title */}
          <div className="flex flex-col  items-center overflow-visible w-full">
            <h2
              className="text-center uppercase"
              style={{
                fontFamily: "superscore-xwide-open-vf, sans-serif",
                fontSize: "clamp(2rem, 7.22vw, 104px)",
                fontWeight: 400,
                lineHeight: "100%",
                color: "var(--brand--base)",
                opacity: 1,
                whiteSpace: "nowrap",
              }}
            >
              Converse
            </h2>
            <h2
              className="text-center uppercase"
              style={{
                fontFamily: "superscore-xwide-open-vf, sans-serif",
                fontSize: "clamp(2rem, 7.22vw, 104px)",
                fontWeight: 400,
                lineHeight: "100%",
                color: "var(--brand--base)",
                opacity: 1,
              }}
            >
              2convert
            </h2>
          </div>

          {/* Creative Inner — 2-col: sticky heading + cards grid */}
          <div className="flex md:flex-row flex-col gap-12 w-full items-start justify-between">
            {/* Heading (centered, non-sticky at smaller screens) */}
            <div className="flex flex-col items-center text-center gap-8 max-w-md">
              <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
                <h3 style={{ ...DISPLAY_M, color: "white", textTransform: "uppercase" }}>
                  NEW CONCEPTS, <br />NEW CUSTOMERS
                </h3>
                <p style={{ ...TEXT_L, color: "#ccc" }}>
                  <span style={{ color: "white", fontWeight: 600 }}>The algorithms favor</span>
                  <strong> concept diversity. </strong>100 variations of your favorite static ad will not
                  get you reach. Our videos will.
                </p>
              </div>
              <div className="w-full flex justify-center md:justify-start">
                <CTABtn
                buttonsRef={buttonsRef}
              />
              </div>
            </div>

            {/* Cards */}
            <div
              className="flex flex-col gap-5 flex-none w-full md:w-4/12"
              // style={{
              //   gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              //   gap: "1.5rem",
              // }}
            >
              {CREATIVE_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex rounded-lg"
                  style={{ backgroundColor: "#242424", padding: "8px" }}
                >
                  <div
                    className="flex flex-col gap-8 rounded-lg w-full"
                    style={{
                      border: "1px solid #4d4d4d",
                      backgroundColor: "#1a1a1a",
                      padding: "1.5rem 1.5rem 2rem",
                    }}
                  >
                    {/* Image */}
                    <div
                      className="relative w-full rounded-lg overflow-hidden"
                      style={{ aspectRatio: "4/3" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.image.src}
                        alt={card.image.alt}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full"
                        style={{ objectFit: "cover", objectPosition: "50% 20%" }}
                      />
                    </div>

                    {/* Text */}
                    <div className="mt-auto flex flex-col gap-2">
                      <h4 style={{ ...DISPLAY_2XS, color: "white" }}>{card.title}</h4>
                      <p style={{ ...TEXT_M, color: "white" }}>{card.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
