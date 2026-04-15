"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { Baloo_2 } from "next/font/google";
import Logo from "./Logo";
import { useLeadForm } from "./forms/LeadFormModal";
import CTABtn from "./CTABtn";

/* ─────────────────────────────────────────────
   CSS variables from rocket-reals.webflow.shared.*.min.css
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
  { src: "/brand-logos/4Ps_large_On.png",   alt: "4Ps" },
  { src: "/brand-logos/eros_large_on.png",   alt: "Eros" },
  { src: "/brand-logos/Grab_large_on.png",   alt: "Grab" },
  { src: "/brand-logos/nwtg_large_on.png",   alt: "NWTG" },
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
              className="min-w-18.75 min-h-7.5 w-auto object-contain pointer-events-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Mobile dropdown menu ─── */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={`
        absolute top-full left-0 right-0 my-2 z-100
        bg-(--ink--dark) border border-[#333] rounded-md overflow-hidden
        transition-all duration-400 ease-in-out
        ${open
          ? "max-h-24 opacity-100 translate-y-0 pointer-events-auto"
          : "max-h-0   opacity-0  -translate-y-2 pointer-events-none"
        }
      `}
    >
      <nav role="navigation" className="h-16">
        <Link
          href="/blog"
          onClick={onClose}
          className="flex items-center h-full px-6 text-white font-bold text-xs no-underline hover:bg-white hover:text-[#242424] transition-colors"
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
  const buttonsRef = useRef<HTMLDivElement>(null);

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
              className={`${NAV_BLOCK} max-[991px]:hidden w-auto! px-6 text-white text-md ${ballo2.className} font-semibold leading-8.5 tracking-[-0.26px] no-underline hover:bg-white transition-all duration-300 hover:text-[#242424]  font-['Inter',sans-serif]`}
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
              className={`${NAV_BLOCK} max-[991px]:hidden rounded-[10px] p-2 py-3 h-full`}
            >
              {/* <button
                onClick={openBookCall}
                data-gtm="booking-cta"
                className={`flex items-center justify-center gap-2 text-(--black--dark) rounded-lg py-6 px-8  no-underline  transition-colors bg-(--brand--base) h-full cursor-pointer hover:opacity-85 border-none font-['Inter',sans-serif]  `}
              >
                <span className="text-lg font-semibold leading-[80%] whitespace-nowrap">
                  Book Your Call
                  </span>
              </button> */}
              <CTABtn 
              buttonsRef={buttonsRef}
              />
            </div>

            {/* ⑤ Hamburger — hidden at ≥992px */}
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((p) => !p)}
              className={`${NAV_BLOCK} min-[992px]:hidden shrink-0 w-auto! px-5 cursor-pointer bg-(--ink--dark) border border-[#333] rounded-lg`}
            >
              {/* Icon container: relative để 2 icon stack lên nhau */}
              <span className="relative flex items-center justify-center w-6 h-6">
                {/* ph-list: hiện khi đóng, ẩn khi mở */}
                <i
                  className="ph ph-list text-2xl text-white absolute inset-0 flex items-center justify-center
                    transition-all duration-300 ease-in-out
                    "
                  style={{
                    opacity:   mobileOpen ? 0 : 1,
                    transform: mobileOpen ? "rotate(45deg) scale(0.6)" : "rotate(0deg) scale(1)",
                  }}
                />
                {/* ph-x: ẩn khi đóng, hiện khi mở */}
                <i
                  className="ph ph-x text-2xl text-white absolute inset-0 flex items-center justify-center
                    transition-all duration-300 ease-in-out
                    "
                  style={{
                    opacity:   mobileOpen ? 1 : 0,
                    transform: mobileOpen ? "rotate(0deg) scale(1)" : "rotate(-45deg) scale(0.6)",
                  }}
                />
              </span>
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
