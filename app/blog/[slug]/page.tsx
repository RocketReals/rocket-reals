import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/custom/Header";
import Footer from "@/components/custom/Footer";
import { BLOG_POSTS } from "@/lib/blog-data";
import ArticleCTAButton from "./ArticleCTAButton";
import CTABtn from "@/components/custom/CTABtn";
import InlineCTABtn from "./InlineCTABtn";

// ─── Static params ────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Rocket Reals Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

// ─── Typography helpers ───────────────────────────────────────────────────────

const PRIMARY_FONT = "univers-next-pro-condensed, sans-serif";
const BODY_FONT = "univers-next-pro, sans-serif";

// ─── Article Hero ─────────────────────────────────────────────────────────────

function ArticleHero({ post }: { post: (typeof BLOG_POSTS)[number] }) {
  return (
    <section className="w-full" style={{ backgroundColor: "#0d0d0f" }}>
      <div className="max-w-3xl mx-auto px-5 pt-8 pb-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-5">
          <Link
            href="/blog"
            className="text-xs font-semibold uppercase tracking-widest no-underline transition-opacity hover:opacity-70"
            style={{ fontFamily: BODY_FONT, color: "#666" }}
          >
            Blog
          </Link>
          <span style={{ color: "#444" }}>›</span>
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ fontFamily: BODY_FONT, color: "#666" }}
          >
            {post.category}
          </span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-start">
          {/* Left col: date + title + author */}
          <div className="flex flex-col gap-5">
            {post.date && (
              <span
                className="text-xs uppercase tracking-widest"
                style={{ fontFamily: BODY_FONT, color: "#666" }}
              >
                {post.date}
              </span>
            )}

            <h1
              className="m-0"
              style={{
                fontFamily: PRIMARY_FONT,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
              }}
            >
              {post.title}
            </h1>

            {/* Author row */}
            <div className="flex items-center gap-3 mt-1">
              {post.avatar && (
                <Image
                  src={post.avatar}
                  alt={post.author}
                  width={44}
                  height={44}
                  className="rounded-full object-cover shrink-0"
                  style={{ height: "auto" }}
                />
              )}
              <div>
                <p
                  className="m-0 text-sm font-semibold"
                  style={{ fontFamily: BODY_FONT, color: "#ccc" }}
                >
                  {post.author}
                </p>
                <p
                  className="m-0 text-xs"
                  style={{ fontFamily: BODY_FONT, color: "#666" }}
                >
                  {post.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero image — full-width inside container */}
      <div className="max-w-3xl mx-auto px-5 pb-0">
        <div
          className="relative w-full overflow-hidden rounded-2xl"
          style={{ aspectRatio: "16/9" }}
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>
      </div>
    </section>
  );
}

// ─── Rich Text Body ───────────────────────────────────────────────────────────

function ArticleBody({ content }: { content: string }) {
  return (
    <section
      className="py-14"
      // style={{ backgroundColor: "#1a1a1a" }}
    >
      <div className="max-w-3xl mx-auto px-5">
        <div
          className="blog-richtext"
          style={{ fontFamily: BODY_FONT }}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </section>
  );
}

// ─── Inline CTA card ─────────────────────────────────────────────────────────

function InlineCTA() {
  return (
    <section className="py-6" style={{ backgroundColor: "#1a1a1a" }}>
      <div className="max-w-3xl mx-auto px-5">
        <div
          className="rounded-2xl p-8 flex flex-col gap-5"
          style={{ backgroundColor: "#0d0d0f", border: "1px solid #242424" }}
        >
          {/* Tag */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border w-fit"
            style={{ borderColor: "#333" }}
          >
            <i className="ph-fill ph-shooting-star text-sm" style={{ color: "var(--brand--base)" }} />
            <span
              className="text-xs font-semibold"
              style={{ fontFamily: BODY_FONT, color: "#ccc" }}
            >
              <span style={{ color: "#fff", fontWeight: 700 }}>12,700</span> Ads Launched
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <p
              className="m-0 font-bold"
              style={{
                fontFamily: PRIMARY_FONT,
                fontSize: "clamp(1.4rem, 3vw, 2rem)",
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
            >
              Learn How to Convert with Conversations
            </p>
            <p className="m-0 text-sm" style={{ fontFamily: BODY_FONT, color: "#999" }}>
              Stay up to date with the latest content
            </p>
          </div>

          {/* <ArticleCTAButton label="Book Your Call" /> */}
          <InlineCTABtn />
        </div>
      </div>
    </section>
  );
}

// ─── Author Block ─────────────────────────────────────────────────────────────

function AuthorBlock({ post }: { post: (typeof BLOG_POSTS)[number] }) {
  return (
    <section className="pb-16" style={{ backgroundColor: "#1a1a1a" }}>
      <div className="max-w-3xl mx-auto px-5">
        {/* Separator */}
        <div className="w-full h-px mb-10" style={{ backgroundColor: "#2a2a2a" }} />

        <div className="flex items-start gap-5">
          {post.avatar && (
            <Image
              src={post.avatar}
              alt={post.author}
              width={64}
              height={64}
              className="rounded-full object-cover shrink-0 scale-75"
              style={{ height: "auto" }}
            />
          )}
          <div className="flex flex-col gap-3">
            {/* Name + socials row */}
            <div className="flex items-center gap-4 flex-wrap">
              <div>
                <p
                  className="m-0 font-semibold"
                  style={{ fontFamily: BODY_FONT, color: "#fff", fontSize: "0.95rem" }}
                >
                  {post.author}
                </p>
                <p
                  className="m-0 text-xs"
                  style={{ fontFamily: BODY_FONT, color: "#666" }}
                >
                  {post.role}
                </p>
              </div>

              {post.authorSocials && (
                <div className="flex items-center gap-3 ml-auto">
                  {post.authorSocials.linkedin && (
                    <a
                      href={post.authorSocials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-opacity hover:opacity-60"
                      style={{ color: "#666" }}
                    >
                      <i className="ph-fill ph-linkedin-logo text-lg" />
                    </a>
                  )}
                  {post.authorSocials.twitter && (
                    <a
                      href={post.authorSocials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-opacity hover:opacity-60"
                      style={{ color: "#666" }}
                    >
                      <i className="ph-fill ph-twitter-logo text-lg" />
                    </a>
                  )}
                  {post.authorSocials.tiktok && (
                    <a
                      href={post.authorSocials.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-opacity hover:opacity-60"
                      style={{ color: "#666" }}
                    >
                      <i className="ph-fill ph-tiktok-logo text-lg" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {post.authorBio && (
              <p
                className="m-0 text-sm leading-relaxed"
                style={{ fontFamily: BODY_FONT, color: "#999" }}
              >
                {post.authorBio}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Related Articles ─────────────────────────────────────────────────────────

function RelatedArticles({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const related = BLOG_POSTS.filter((p) => p.slug !== currentSlug).slice(0, 2);
  if (related.length === 0) return null;

  return (
    <section className="py-16" style={{ backgroundColor: "#0d0d0f" }}>
      <div className="max-w-3xl mx-auto px-5 flex flex-col gap-10">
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
          Related Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {related.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-4 no-underline"
            >
              <div
                className="relative w-full overflow-hidden rounded-xl"
                style={{ aspectRatio: "16/10" }}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 360px"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ backgroundColor: "var(--brand--base)" }}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ fontFamily: BODY_FONT, color: "var(--brand--base)" }}
                >
                  {post.category}
                </span>
                <p
                  className="m-0 line-clamp-3 group-hover:opacity-80 transition-opacity"
                  style={{
                    fontFamily: PRIMARY_FONT,
                    fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
                    fontWeight: 800,
                    color: "#fff",
                    lineHeight: 1.2,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {post.title}
                </p>
                <p
                  className="m-0 text-sm"
                  style={{ fontFamily: BODY_FONT, color: "#666" }}
                >
                  {post.author} · {post.role}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Bottom CTA ───────────────────────────────────────────────────────────────

function BottomCTA() {
  return (
    <section className="py-20" style={{ backgroundColor: "#0d0d0f" }}>
      <div className="max-w-3xl mx-auto px-5">
        <div
          className="rounded-2xl px-8 py-14 md:px-14 flex flex-col gap-8"
          style={{ backgroundColor: "#1a1a1a", border: "1px solid #242424" }}
        >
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

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <ArticleCTAButton label="Book Your Call" />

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

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main style={{ backgroundColor: "#0d0d0f" }}>
   
      <ArticleHero post={post} />
      {post.content ? (
        <>
          <ArticleBody content={post.content} />
          <InlineCTA />
          <AuthorBlock post={post} />
        </>
      ) : (
        <section className="py-20" style={{ backgroundColor: "#1a1a1a" }}>
          <div className="max-w-3xl mx-auto px-5">
            <p style={{ fontFamily: BODY_FONT, color: "#999" }}>
              Full article coming soon.
            </p>
          </div>
        </section>
      )}
      <RelatedArticles currentSlug={slug} />
      <BottomCTA />
     
    </main>
  );
}
