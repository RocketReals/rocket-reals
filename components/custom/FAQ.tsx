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
    q: "What makes StreetTalk different from other creative agencies?",
    a: "We have found most creative agencies focus on driving either top of funnel awareness or bottom funnel conversion. Our Conversation Creative has full funnel effects. Audiences discover products through our creative, but most of our heavy lifting is done where other agencies tend to stay away: the messy middle of the funnel. Through education & entertainment, we drive extreme consideration, validated through your engagement metrics. Appearing native to the platform you are advertising on, our creative stops the scroll, grabs and keeps attention, drives consideration, and ultimately conversion of new customers!",
  },
  {
    q: "How much does it cost to work with StreetTalk?",
    a: "We offer several different options for brands to engage with us, from trial packages, to low volume subscriptions to high volume subscriptions. We also offer ways to customize your creative package. Book a call and we can recommend the right offer for you.",
  },
  {
    q: "Do you accept one-off projects or is this a long-term partnership model?",
    a: "We proudly offer trial packages for new brands. Approximately 2 out of 3 brands subscribe after gauging the performance of their first package of creatives as brands tend to always need new, fresh content and our costs per asset decrease significantly with our subscription model.",
  },
  {
    q: "Can your videos be used for paid advertising or just organic posts?",
    a: "Our creative is primarily designed to be used for Paid Advertising on vertical video formats, such as TikTok, Facebook & Instagram Stories & Reels, YouTube Shorts, and Snap. The editing would be different for organic posts, and is certainly something we are familiar with, so brands simply need to ask and we are happy to customize a quote to include organic assets!",
  },
  {
    q: "What types of brands usually work with StreetTalk?",
    a: "We primarily partner with consumer brands. This includes lifestyle, beauty, wellness, CPG, food, beverage, tech, apparel, and consumer services. Our format works well for brands competing in noisy markets where trust and social proof matter, but also for brands that are solving new problems. If your audience responds to candid reactions and conversational storytelling, you're a great fit.",
  },
  {
    q: "Are the conversations in your videos actually real?",
    a: "Yes! We film real people giving real opinions. We guide the conversation with prompts so the final content stays aligned with your brand story, but nothing is delivered line-by-line. People speak in their own voice, which keeps the footage authentic, unpredictable, and fun. Clients choose us because our content is real, not rehearsed.",
  },
  {
    q: "What does your production process look like?",
    a: "We start by getting to know your audience, your goals, and the story you want to tell. From there, we shape a conversational approach that feels authentic to your brand. We design prompts to ignite conversations and develop hooks that will grab attention of the viewer, with angles that support your strategy. On filming days, our team captures real reactions and genuine energy from people who match your target audience. After that, we edit with intention and refine each cut so it's optimized for the platforms you care about.",
  },
  {
    q: "What exactly does StreetTalk do?",
    a: "Brands hire us to interview random people from their target demographic about their product or service. We assign a dedicated Creative Strategist who partners with you through the entire process from briefing to final delivery of edited assets, designed to educate, entertain, and convert your audience into new, loyal customers.",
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
            fontFamily: "univers-next-pro, sans-serif",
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
            fontFamily: "univers-next-pro, sans-serif",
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
