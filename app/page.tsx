import Hero from "@/components/custom/Hero";
import VideoLibrary from "@/components/custom/VideoLibrary";
import Process from "@/components/custom/Process";
import Creative from "@/components/custom/Creative";
import Cases from "@/components/custom/Cases";
import FAQ from "@/components/custom/FAQ";
import NewsletterCTA from "@/components/custom/NewsletterCTA";
import InView from "@/components/custom/InView";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* Hero — no delay, starts immediately */}
      <InView animation="fade-up" duration="duration-700">
        <Hero />
      </InView>

      {/* Video Library — fades up */}
      <InView animation="fade-up" duration="duration-700" delay="delay-100">
        <VideoLibrary />
      </InView>

      {/* Process — slides in from left */}
      <InView animation="fade-left" duration="duration-700">
        <Process />
      </InView>

      {/* Creative — slides in from right */}
      <InView animation="fade-right" duration="duration-700">
        <Creative />
      </InView>

      {/* Cases — fades up */}
      <InView animation="fade-up" duration="duration-700">
        <Cases />
      </InView>

      {/* FAQ — fades up */}
      <InView animation="fade-up" duration="duration-700">
        <FAQ />
      </InView>

      {/* Newsletter CTA — zoom in */}
      <InView animation="zoom" duration="duration-700">
        <NewsletterCTA />
      </InView>
    </main>
  );
}

