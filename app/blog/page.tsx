import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/custom/Header";
import Footer from "@/components/custom/Footer";
import { FEATURED_POST, RECENT_POSTS } from "@/lib/blog-data";
import BlogCTAButton from "./BlogCTAButton";

export const metadata: Metadata = {
  title: "Blog | Rocket Reals",
  description:
    "The latest in brand marketing news. Discover how authentic, unscripted content outperforms traditional ads in paid media campaigns.",
};

// ─── Typography helpers ───────────────────────────────────────────────────────

const PRIMARY_FONT = "univers-next-pro-condensed, sans-serif";
const BODY_FONT = "univers-next-pro, sans-serif";

// ─── Blog Hero ────────────────────────────────────────────────────────────────

function BlogHero() {
  return (
    <section
      className="relative w-full overflow-hidden pt-8 pb-14"
      style={{ backgroundColor: "#0d0d0f" }}
    >
      <div className="max-w-3xl mx-auto px-5 relative h-[200px]">

        {/* Decorative background text "The Corner" — mirroring original */}
        <div className="absolute inset-0 flex flex-col justify-center pointer-events-none select-none overflow-hidden">
          <span
            className="block leading-none uppercase opacity-[0.14] whitespace-nowrap"
            style={{
              fontFamily: PRIMARY_FONT,
              fontSize: "clamp(5rem, 18vw, 14rem)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.03em",
            }}
          >
            The Corner
          </span>
          <span
            className="block leading-none uppercase opacity-[0.04] whitespace-nowrap"
            style={{
              fontFamily: PRIMARY_FONT,
              fontSize: "clamp(5rem, 18vw, 14rem)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.03em",
            }}
          >
            The Corner
          </span>
        </div>

        {/* Actual heading content */}
        <div className="relative flex flex-col gap-3 pt-32">
          <h1
            className="m-0"
            style={{
              fontFamily: PRIMARY_FONT,
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            RockketReels Blog
          </h1>
          <p
            className="m-0"
            style={{
              fontFamily: BODY_FONT,
              fontSize: "1.125rem",
              color: "#fff",
              lineHeight: 1.4,
            }}
          >
            The latest in brand marketing and Rocket Reals news.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Featured Post Card ───────────────────────────────────────────────────────

function FeaturedPost() {
  const post = FEATURED_POST;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block no-underline"
    >
      {/* Image */}
      <div className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: "16/9" }}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 940px"
          priority
        />
        {/* Green tint overlay on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
          style={{ backgroundColor: "var(--brand--base)" }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 pt-5">
        <span
          className="uppercase text-xs font-semibold tracking-widest"
          style={{ fontFamily: BODY_FONT, color: "var(--brand--base)" }}
        >
          {post.category}
        </span>
        <h2
          className="m-0 group-hover:opacity-80 transition-opacity"
          style={{
            fontFamily: PRIMARY_FONT,
            fontSize: "clamp(1.75rem, 4vw, 3rem)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {post.title}
        </h2>

        {/* Author row */}
        {post.avatar && (
          <div className="flex items-center gap-3 mt-1">
            <Image
              src={post.avatar}
              alt={post.author}
              width={36}
              height={36}
              className="rounded-full object-cover shrink-0"
              style={{ height: "auto" }}
            />
            <div>
              <p className="m-0 text-sm font-semibold" style={{ fontFamily: BODY_FONT, color: "#ccc" }}>
                {post.author}
              </p>
              <p className="m-0 text-xs" style={{ fontFamily: BODY_FONT, color: "#666" }}>
                {post.role}
              </p>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

// ─── Blog Card (grid items) ───────────────────────────────────────────────────

function BlogCard({ post }: { post: (typeof RECENT_POSTS)[number] }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col no-underline gap-4">
      {/* Image */}
      <div
        className="relative w-full overflow-hidden rounded-xl"
        style={{ aspectRatio: "16/10" }}
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 460px"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
          style={{ backgroundColor: "var(--brand--base)" }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <span
          className="uppercase text-xs font-semibold tracking-widest"
          style={{ fontFamily: BODY_FONT, color: "var(--brand--base)" }}
        >
          {post.category}
        </span>
        <p
          className="m-0 line-clamp-3 group-hover:opacity-80 transition-opacity"
          style={{
            fontFamily: PRIMARY_FONT,
            fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
          }}
        >
          {post.excerpt}
        </p>

        {/* Author */}
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-sm" style={{ fontFamily: BODY_FONT, color: "#ccc" }}>
            {post.author}
          </span>
          <span className="text-sm" style={{ color: "#666" }}>•</span>
          <span className="text-sm" style={{ fontFamily: BODY_FONT, color: "#666" }}>
            {post.role}
          </span>
        </div>
      </div>
    </Link>
  );
}

// ─── Blog Directory section ───────────────────────────────────────────────────

function BlogDirectory() {
  return (
    <section className="py-16" style={{ backgroundColor: "#0d0d0f" }}>
      <div className="max-w-3xl mx-auto px-5 flex flex-col gap-16">

        {/* Featured */}
        <FeaturedPost />

        {/* Recent Articles */}
        <div className="flex flex-col gap-8">
          <h2
            className="m-0"
            style={{
              fontFamily: PRIMARY_FONT,
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            Recent Articles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {RECENT_POSTS.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

// ─── Blog CTA section ─────────────────────────────────────────────────────────

function BlogCTA() {
  return (
    <section
      className="py-20"
      style={{ backgroundColor: "#0d0d0f" }}
    >
      <div className="max-w-3xl mx-auto px-5">
        <div
          className="rounded-2xl px-8 py-14 md:px-14 flex flex-col gap-8"
          style={{ backgroundColor: "#1a1a1a", border: "1px solid #242424" }}
        >
          {/* Header */}
          <div className="flex flex-col gap-3">
            <h2
              className="m-0"
              style={{
                fontFamily: PRIMARY_FONT,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1,
                letterSpacing: "-0.02em",
              }}
            >
              Get people talking about your brand
            </h2>
            <p
              className="m-0"
              style={{ fontFamily: BODY_FONT, fontSize: "1.125rem", color: "#999", lineHeight: 1.4 }}
            >
              Start converting with conversations today
            </p>
          </div>

          {/* Bottom row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <BlogCTAButton />

            {/* Callouts */}
            <div className="flex flex-wrap gap-6">
              {[
                { icon: "ph-fill ph-shooting-star", label: "<strong>12,700</strong> Ads Launched" },
                { icon: "ph-fill ph-microphone-stage", label: "<strong>25+</strong> Hosts Across the U.S." },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <i className={`${icon} text-lg`} style={{ color: "var(--brand--base)" }} />
                  <p
                    className="m-0 text-sm"
                    style={{ fontFamily: BODY_FONT, color: "#ccc" }}
                    dangerouslySetInnerHTML={{ __html: label }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BlogPage() {
  return (
    <main className="overflow-x-hidden" style={{ backgroundColor: "#0d0d0f" }}>
      <BlogHero />
      <BlogDirectory />
      <BlogCTA />
    </main>
  );
}
