"use client";

import NewsletterForm from "./forms/NewsletterForm";

// ─── Typography constants ─────────────────────────────────────────────────────

const PRIMARY_FONT = "univers-next-pro-condensed, sans-serif";

const DISPLAY_S: React.CSSProperties = {
  fontFamily: PRIMARY_FONT,
  fontSize: "2.5rem",
  lineHeight: 1.1,
  fontWeight: 900,
  letterSpacing: "calc(-0.03 * 2.5rem)",
  textTransform: "uppercase",
  margin: 0,
};

const TEXT_L: React.CSSProperties = {
  fontFamily: "univers-next-pro, sans-serif",
  fontSize: "1.125rem",
  lineHeight: 1.2,
  fontWeight: 400,
  margin: 0,
};

// ─── Main Component ──────────────────────────────────────────────────────────

export default function NewsletterCTA() {
  return (
    <section
      id="typeform"
      className="relative w-full mx-auto max-w-360"
      style={{ paddingTop: "4rem", paddingBottom: "4rem", backgroundColor: "#0d0d0f" }}
    >
      <div className="px-5 flex flex-col items-center text-center">
        <div className="flex flex-col gap-8 w-full max-w-2xl">

          {/* Heading */}
          <div className="flex flex-col gap-3 items-center">
            <h3 style={{ ...DISPLAY_S, color: "white" }}>
              WANT TO SEE THE <br /> BANGER OF THE WEEK?
            </h3>
            <p style={{ ...TEXT_L, color: "#ccc" }}>
              Subscribe to see our favorite asset created each week!
            </p>
          </div>

          {/* Newsletter form */}
          <div className="w-full text-left">
            <NewsletterForm />
          </div>

        </div>
      </div>
    </section>
  );
}

