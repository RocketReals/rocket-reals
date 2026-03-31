"use client";

import { brand } from "@/lib/brand";
import Logo2 from "./Logo2";
import FooterNewsletterForm from "./forms/FooterNewsletterForm";

// ─── Footer Link Group ────────────────────────────────────────────────────────

function FooterLinkGroup({
  heading,
  children,
  newsletter,
}: {
  heading: string;
  children: React.ReactNode;
  newsletter?: boolean;
}) {
  return (
    <div
      className={[
        "flex flex-col gap-4",
        newsletter ? "min-w-85" : "flex-1",
      ].join(" ")}
    >
      {/* .footer-link-heading: font-secondary, white, 1rem, fw600, ls-tight */}
      <div
        className="text-center md:text-left text-base font-semibold leading-[120%] tracking-[-0.16px] m-0"
        style={{ 
          fontFamily: "var(--font-secondary)", 
          color: "var(--black--dark)" 
        }}
      >
        {heading}
      </div>
      {children}
    </div>
  );
}

function FooterLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-center md:text-left hover:underline text-base font-normal leading-[120%] tracking-[-0.16px] no-underline m-0 opacity-100 hover:opacity-70 transition-opacity duration-200"
      style={{ fontFamily: "var(--font-secondary)", color: "var(--ink--light)" }}
    >
      {label}
    </a>
  );
}

// ─── Newsletter Form (HubSpot replace) ────────────────────────────────────────

// function FooterNewsletter() {
//   const [email, setEmail] = useState("");
//   const [submitted, setSubmitted] = useState(false);

//   if (submitted)
//     return (
//       <p
//         className="text-base m-0"
//         style={{ fontFamily: "var(--font-secondary)", color: "var(--white--pure)" }}
//       >
//         ✓ You&apos;re subscribed!
//       </p>
//     );

//   return (
//     <div className="flex flex-col w-full max-w-145.5">
//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           if (email) setSubmitted(true);
//         }}
//         className="relative"
//       >
//         <input
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="Your email"
//           required
//           className="w-full bg-transparent border-0 rounded-none pb-2 pr-20 text-base font-medium leading-none h-6 outline-none"
//           style={{
//             fontFamily: "var(--font-secondary)",
//             color: "var(--white--pure)",
//             borderBottom: "1px solid var(--white--pure)",
//           }}
//         />
//         <button
//           type="submit"
//           className="absolute top-1/2 right-0 -translate-y-1/2 -mt-4 text-xs font-medium leading-none border-0 rounded px-4 py-2.25 cursor-pointer hover:opacity-90 transition-opacity"
//           style={{
//             fontFamily: "var(--font-secondary)",
//             backgroundColor: "var(--white--pure)",
//             color: "var(--brand--base)",
//           }}
//         >
//           Subscribe
//         </button>
//       </form>
//       <p
//         className="text-sm mt-2 leading-[120%] m-0"
//         style={{ fontFamily: "var(--font-secondary)", color: "var(--sky--light)" }}
//       >
//         By signing up, you agree to our Privacy Policy
//       </p>
//     </div>
//   );
// }

// ─── Main Component ──────────────────────────────────────────────────────────

export default function Footer() {
  return (
    /* .section.footer → padding: 0.5rem */
    <section className="p-2 bg-white">
      {/* .footer-card → bg: --blue--base, border-radius: 0.5rem,
          padding: 4.5rem 1.5rem 1.5rem, flex column, gap 1.5rem, overflow hidden */}
      <div className="rounded-lg pt-12 px-6 pb-6 flex flex-col gap-6 overflow-hidden" style={{ backgroundColor: "var(--brand--base)" }}>
        {/* container-base: max-w 1280px, mx auto */}
        <div className="w-full max-w-7xl mx-auto">
          {/* .footer-inner → flex column, gap 1.5rem */}
          <div className="flex flex-col gap-6">
            {/* .footer-link-groups → flex, justify-content: space-between, gap 1rem, wrap */}
            <div className="flex flex-col items-center md:flex-row md:justify-between md:items-stretch gap-4 flex-wrap">
              {/* Column 1 — Company + Address */}
              <FooterLinkGroup heading="© 2026 Rocket Reels LLC">
               <span></span>
              </FooterLinkGroup>

              {/* Column 2 — Site */}
              <FooterLinkGroup heading="Site">
                <FooterLink href="/" label="Home" />
                <FooterLink href="#" label="Contact" />
              </FooterLinkGroup>

              {/* Column 3 — Social */}
              <FooterLinkGroup heading="Find Us">
                <FooterLink href="https://x.com/heyStreetTalk"                       label="X"         external />
                <FooterLink href="https://www.linkedin.com/company/streettalkads/"    label="LinkedIn"  external />
                <FooterLink href="https://www.tiktok.com/@heystreettalk"              label="TikTok"    external />
                <FooterLink href="https://www.instagram.com/heystreettalk/"           label="Instagram" external />
              </FooterLinkGroup>
              

              {/* Column 4 — Newsletter */}
              {/* <FooterLinkGroup heading="Newsletter" newsletter>
                <FooterNewsletterForm />
              </FooterLinkGroup> */}
            </div>
            {/* .footer-meta → display:none in CSS, không render */}
          </div>
        </div>

        {/* .footer-logo → full width flex center; logo opacity 0.15 */}
        <div className="scale-100 my-10">
          <Logo2 />
          </div>
      </div>
    </section>
  );
}
