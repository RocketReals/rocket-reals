"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { Baloo_2 } from "next/font/google";
import Logo from "./Logo";
import { useLeadForm } from "./forms/LeadFormModal";

/* ─────────────────────────────────────────────
   CSS variables from streettalk.webflow.shared.*.min.css
   --ink--dark:      #1a1a1a  (block bg)
   --ink--light:     #333     (block border)
   --ink--base:      #242424
   --blue--base:     #4242d7  (button bg)
   --blue--dark:     #2f2fb5  (button hover)
   --blue--lighter:  #c0c0f2  (button border)
   --white--pure:    #ffffff
───────────────────────────────────────────── */

const ballo2 = Baloo_2(
  {
    variable: "--font-geist-mono",
    subsets: ["latin"],
  }
);

const BRAND_LOGOS = [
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

/* ─── Logo Marquee ─────────────────────────────
   Original: .navigation-marquee { position: absolute }
   Parent .logo-bar-block: position: relative; overflow: hidden
   The track scrolls via requestAnimationFrame at speed 0.5px/frame
─────────────────────────────────────────────── */
function LogoMarquee() {
  const listRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".lb-item"));
    items.forEach((item) => list.appendChild(item.cloneNode(true)));
    const totalWidth = items.reduce((acc, item) => acc + item.offsetWidth, 0);

    function animate() {
      posRef.current -= 0.5;
      if (Math.abs(posRef.current) >= totalWidth) posRef.current = 0;
      if (list) list.style.transform = `translateX(${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(animate);
    }
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  return (
    /* navigation-marquee: position absolute, fills the relative parent */
    <div className="absolute inset-0 overflow-hidden flex items-center">
      <div ref={listRef} className="flex items-center will-change-transform">
        {BRAND_LOGOS.map((logo, i) => (
          <div
            key={i}
            className="lb-item inline-flex items-center justify-center shrink-0 px-4 min-h-7.5"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={80}
              height={28}
              loading={i < 6 ? "eager" : "lazy"}
              priority={i < 6}
              className="min-w-18.75 min-h-7.5 w-auto object-contain pointer-events-none filter-[brightness(0%)_invert()_grayscale(100000%)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Mobile dropdown menu ─── */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="absolute top-full left-0 right-0 my-2 z-100 bg-(--ink--dark) border border-[#333] rounded-md h-16">
      <nav role="navigation" className="h-full">
        <Link
          href="/blog"
          onClick={onClose}
          className="flex items-center h-full px-6 text-white font-bold text-base no-underline hover:bg-white hover:text-[#242424] transition-colors"
        >
          Our Works
        </Link>
      </nav>
    </div>
  );
}

/* ─── Shared nav-block classes ───────────────────
   border border-[#333] bg-[#1a1a1a] rounded-lg flex justify-center items-center h-full
─────────────────────────────────────────────── */
const NAV_BLOCK = "border border-[#333] bg-[#1a1a1a] rounded-lg flex justify-center items-center h-full";

/* ─── Main Header ─────────────────────────────
   Structure from HTML:
   .navigation.w-nav (position:fixed, bg transparent, max-height:70px)
     └ .container-navigation.w-container
         └ .navigation-blocks (flex, height:66px, gap:4px)
             ├ .navigation-block.logo-block       (flex:none, max-w:222px, pad:1rem)
             ├ .navigation-block.link-block       (w:auto, hidden on tablet ≤991px)
             ├ .navigation-block.logo-bar-block   (flex:1, position:relative, overflow:hidden)
             ├ .navigation-block.button-block     (flex:none, w:auto, pad:0.5rem, hidden ≤991px)
             └ .navigation-block.nav-menu-button  (hidden on desktop ≥992px)
─────────────────────────────────────────────── */
const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open: openBookCall } = useLeadForm();

  return (
    <>
      {/* Phosphor Icons */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/regular/style.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.1/src/fill/style.css" />

      {/* navigation: transparent bg, fixed, max-height 70px */}
      <div
        role="banner"
        className="fixed top-0 left-0 right-0 z-9999 bg-transparent  max-w-360 h-23.25 mx-2 md:mx-auto max-h-17.5 my-4"
      >
        {/* container-navigation: max-width 1280px, centered */}
        <div className="h-full">

          {/* navigation-blocks: flex row, height 66px, gap 4px */}
          <div className="flex items-center gap-1 h-full ">

            {/* ① Logo block — flex:none, max-width:222px, padding:1rem */}
           <div className="border border-[#333] rounded-lg">
           <Logo />

           </div>

            {/* ② StreetBlog link — hidden at ≤991px */}
            <Link
              href="/blog"
              className={`${NAV_BLOCK} max-[991px]:hidden w-auto! px-6 text-white text-[26px] ${ballo2.className} font-bold leading-8.5 tracking-[-0.26px] no-underline hover:bg-white hover:text-[#242424] transition-colors`}
            >
              Our Work
            </Link>

            {/* ③ Logo bar marquee — flex:1, position:relative, overflow:hidden */}
            <div
              className={`${NAV_BLOCK} flex-1 justify-start! py-4 px-0! relative overflow-hidden max-w-none! w-auto!`}
            >
              <LogoMarquee />
            </div>

            {/* ④ CTA Button — flex:none, padding:0.5rem, hidden at ≤991px */}
            <div
              className={`${NAV_BLOCK} max-[991px]:hidden rounded-[10px] p-2 h-full`}
            >
              <button
                onClick={openBookCall}
                data-gtm="booking-cta"
                className={`${ballo2.className} flex items-center gap-2 text-(--black--dark) rounded-lg p-7 text-3xl font-extrabold leading-none tracking-[-0.32px] no-underline whitespace-nowrap transition-colors bg-(--brand--base) h-full cursor-pointer hover:opacity-85 border-none`}
              >
                Book Your Call
              </button>
            </div>

            {/* ⑤ Hamburger — hidden at ≥992px */}
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((p) => !p)}
              className={`${NAV_BLOCK} min-[992px]:hidden shrink-0 w-auto! px-5 cursor-pointer bg-(--ink--dark) border border-[#333] rounded-lg`}
            >
              <i
                className={`${mobileOpen ? "ph ph-x" : "ph ph-list"} text-2xl text-white`}
              />
            </button>

          </div>
        </div>

        {/* Mobile dropdown */}
        <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </div>

      {/* Spacer to push page content below fixed nav */}
      <div className="h-17.5" />
    </>
  );
};

export default Header;
