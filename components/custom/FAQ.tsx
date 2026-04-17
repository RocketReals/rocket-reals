"use client";

import { useRef, useState } from "react";
import Logo from "./Logo";
import CTABtn from "./CTABtn";
import { Plus } from "lucide-react";

// ─── Typography constants ─────────────────────────────────────────────────────

const PRIMARY_FONT = "univers-next-pro-condensed, sans-serif";

const DISPLAY_2XS: React.CSSProperties = {
  fontFamily: PRIMARY_FONT,
  fontSize: "1.75rem",
  lineHeight: 1,
  fontWeight: 900,
  letterSpacing: "calc(-0.01 * 1.75rem)",
  margin: 0,
};

// ─── FAQ Data ─────────────────────────────────────────────────────────────────

const FAQS = [
  {
    q: "What makes Rocket Reals different from other creative agencies?",
    a: "Most agencies give you polished content that looks like an ad. We give you something that looks like real life — because it is. Real strangers, real reactions, no scripts. That's what stops the scroll in 2026.",
  },
  {
    q: "How much does it cost?",
    a: "We are currently in our founding client phase with limited spots available at a special rate. Book a call and we will find the right package for where you are.",
  },
  {
    q: "Do you accept one-off projects or is this ongoing?",
    a: "We proudly offer trial packages for new brands. Approximately 2 out of 3 brands subscribe after gauging the performance of their first package of creatives as brands tend to always need new, fresh content and our costs per asset decrease significantly with our subscription model.",
  },
  {
    q: "Can your videos be used for paid advertising or just organic posts?",
    a: "We offer one-time packages for brands who want to test the format. Most clients come back — when the content performs, the decision is easy.",
  },
  {
    q: "Can the videos be used for paid ads?",
    a: "That is exactly what they are built for. Every deliverable is edited for Meta, TikTok, Instagram Reels, and YouTube Shorts. Organic versions available on request.",
  },
  {
    q: "Are the reactions real?",
    a: "Yes. Always. We guide the conversation with strategic prompts, but nothing is scripted or rehearsed. People speak in their own words. That is the whole point.",
  },
  {
    q: "What does your process look like?",
    a: "Week one we brief and strategize. Week two we shoot. Week three we edit, revise, and deliver. By week four you are uploading to your ad account and watching the numbers move.",
  },
  {
    q: "Where do you shoot?",
    a: "Currently based in Southeast Asia with shoots across Vietnam and Thailand. Expanding to new markets as we grow — talk to us about your target audience and we will make it work.",
  },
];

// ─── FAQ Accordion Item ───────────────────────────────────────────────────────

function FAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="bg-(--color-ink-light) rounded-[10px] px-5 md:px-8 md:py-3"
      style={{ borderBottom: "1px solid #333" }}
    >
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left gap-4 py-5"
        style={{ background: "none", border: "none", cursor: "pointer" }}
        aria-expanded={open}
      >
        <h3
          style={{
            fontFamily: "Baloo 2, sans-serif",
            fontSize: "1.125rem",
            lineHeight: 1.3,
            fontWeight: 600,
            color: "white",
            margin: 0,
          }}
        >
          {q}
        </h3>
        <span
          className="shrink-0 flex items-center justify-center rounded-full"
          style={{
            width: "32px",
            height: "32px",
            backgroundColor: "#242424",
            border: "1px solid #4d4d4d",
            color: "var(--brand--base)",
            transition: "transform 0.25s ease",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          <Plus size={18} strokeWidth={2.5} />
        </span>
      </button>

      <div
        style={{
          maxHeight: open ? "600px" : "0",
          overflow: "hidden",
          transition: "max-height 0.35s ease",
        }}
      >
        <p
          className="pb-5"
          style={{
            fontFamily: "Baloo 2, sans-serif",
            fontSize: "1rem",
            lineHeight: 1.5,
            fontWeight: 400,
            color: "#FFF",
            margin: 0,
            opacity: 0.6,
          }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function FAQ() {
  const buttonsRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  return (
    <section
      className="relative w-full"
      style={{ paddingTop: "3rem", paddingBottom: "4.5rem", backgroundColor: "#0d0d0f" }}
    >
      <div className="max-w-7xl mx-auto px-5 w-full">
        <div className="flex flex-col gap-10">

          {/* Signage Titles */}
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
              Frequent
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
              Questions
            </h2>
          </div>

          {/* FAQ Card */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ backgroundColor: "#242424" }}
          >
            {/* Card Inner */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                margin: "8px",
                border: "1px solid #4d4d4d",
                backgroundColor: "#1a1a1a",
              }}
            >
              {/* Logo heading */}
              <div className="w-full scale-200 md:scale-250 flex justify-center items-center my-4 md:my-8">
                <Logo />
              </div>

              {/* FAQ Items */}
              <div className="px-1 md:px-8 relative space-y-2">
                {FAQS.map((faq, i) => (
                  <FAQItem
                    key={faq.q}
                    q={faq.q}
                    a={faq.a}
                    open={activeIndex === i}
                    onToggle={() => setActiveIndex(activeIndex === i ? -1 : i)}
                  />
                ))}
              </div>

              {/* CTA Button */}
              <div className="px-1 md:px-8 py-2">
                <CTABtn
                  buttonsRef={buttonsRef}
                  fullWidth
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
