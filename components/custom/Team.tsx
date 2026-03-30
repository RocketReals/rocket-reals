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

// ─── Hosts Data ───────────────────────────────────────────────────────────────

const BASE = "https://cdn.prod.website-files.com/69139d77133dc3a952c5778b/";
const HOSTS = [
  { name: "Eve",      src: `${BASE}691fb24dad02aca4640ff435_eve_streettalk.png` },
  { name: "Jack",     src: `${BASE}691fb243290fc97b6c9c3655_jack-streettalk.png` },
  { name: "Kati",     src: `${BASE}691fb2380e316a0fa62114c1_kati-streetalk.png` },
  { name: "Matt",     src: `${BASE}691fb2216cc3ef6eba08763d_matt_streettalk.png` },
  { name: "Maya",     src: `${BASE}691fae4056bfa022456c9919_maya_streettalk.png` },
  { name: "Kurt",     src: `${BASE}691fb22c4fcd721ea68ab8d2_kurt_streettalk.png` },
  { name: "Scarlett", src: `${BASE}691fae33b025d7d1aab6a4e2_scarlett-strettalk.png` },
];

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Team() {
  return (
    <section
      className="relative w-full"
      style={{ paddingTop: "3rem", paddingBottom: "4.5rem", backgroundColor: "#fef9f0" }}
    >
      <div className="max-w-7xl mx-auto px-5 w-full">
        <div className="flex flex-col items-center gap-10">

          {/* Signage Title */}
          <div className="flex flex-col items-center overflow-visible">
            <h2
              className="text-center uppercase"
              style={{
                fontFamily: "superscore-xwide-open-vf, sans-serif",
                fontSize: "clamp(2rem, 7.22vw, 104px)",
                fontWeight: 400,
                lineHeight: "100%",
                color: "var(--brand--light)",
                opacity: 1,
              }}
            >
              meet the
            </h2>
            <h2
              className="text-center uppercase"
              style={{
                fontFamily: "superscore-xwide-open-vf, sans-serif",
                fontSize: "clamp(2rem, 7.22vw, 104px)",
                fontWeight: 400,
                lineHeight: "100%",
                color: "var(--brand--light)",
                opacity: 0.1,
              }}
            >
              hosts
            </h2>
          </div>

          {/* Heading */}
          <div className="flex flex-col items-center text-center gap-3">
            <h3 style={{ ...DISPLAY_S, color: "#1a1a1a", textTransform: "uppercase" }}>
              a team of freaks in the streets
            </h3>
            <p style={{ ...TEXT_L, color: "#4d4d4d" }}>
              Big energy that entertains and educates your audience
            </p>
          </div>

          {/* Team Grid */}
          <div
            className="flex flex-wrap justify-center w-full"
            style={{ gap: "12px" }}
          >
            {/* Host Items */}
            {HOSTS.map((host) => (
              <div
                key={host.name}
                className="relative overflow-hidden rounded-lg shrink-0"
                style={{
                  width: "calc(25% - 10px)",
                  aspectRatio: "4/5",
                  minWidth: "160px",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={host.src}
                  alt={host.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full"
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                />
              </div>
            ))}

            {/* CTA Card */}
            <div
              className="relative rounded-lg shrink-0 overflow-hidden"
              style={{
                width: "calc(25% - 10px)",
                aspectRatio: "4/5",
                minWidth: "160px",
                backgroundColor: "#242424",
                padding: "8px",
              }}
            >
              <div
                className="relative w-full h-full rounded-lg flex flex-col justify-between overflow-hidden"
                style={{
                  border: "1px solid #4d4d4d",
                  backgroundColor: "#1a1a1a",
                  padding: "1.5rem 1.5rem 2rem",
                }}
              >
                {/* Accent SVG */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://cdn.prod.website-files.com/6912b0cdca70f42604770248/6913bfee03178b776426e2f8_TeamCTAImage.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full opacity-20"
                  style={{ objectFit: "cover" }}
                  aria-hidden="true"
                />

                {/* Text */}
                <div className="relative flex flex-col gap-1">
                  <h3 style={{ ...DISPLAY_S, color: "white" }}>You</h3>
                  <p style={{ ...TEXT_M, color: "white", opacity: 0.8 }}>
                    Apply to be a street interview host today
                  </p>
                </div>

                {/* Button */}
                <a
                  href="https://41c7wd.share-na2.hsforms.com/2GvYS2lxIQNCHm19dQfkgYA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center gap-2 px-4 h-10 rounded-lg self-start mt-4"
                  style={{
                    border: "3px solid var(--brand--lightest)",
                    backgroundColor: "var(--brand--base)",
                    color: "white",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <span>Become a Host</span>
                  <i className="ph ph-microphone-stage text-base" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
