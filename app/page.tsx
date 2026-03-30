import Header from "@/components/custom/Header";
import Hero from "@/components/custom/Hero";
import VideoLibrary from "@/components/custom/VideoLibrary";
import Process from "@/components/custom/Process";
import Creative from "@/components/custom/Creative";
import Team from "@/components/custom/Team";
import Cases from "@/components/custom/Cases";
import FAQ from "@/components/custom/FAQ";
import NewsletterCTA from "@/components/custom/NewsletterCTA";
import Footer from "@/components/custom/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <VideoLibrary />
      <Process />
      <Creative />
      <Cases />
      <FAQ />
      <NewsletterCTA />
      {/* <Team /> */}
    </main>
  );
}
