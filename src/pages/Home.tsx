import TopBar from "@/components/hud/TopBar";
import HeroSection from "@/components/hero/HeroSection";
import RoadmapSection from "@/components/roadmap/RoadmapSection";
import ValueStreamMatrix from "@/components/matrix/ValueStreamMatrix";
import FeaturedTalks from "@/components/featured/FeaturedTalks";
import PastSpeakersWall from "@/components/speakers/PastSpeakersWall";
import FooterSection from "@/components/footer/FooterSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-text-primary overflow-x-hidden">
      {/* ambient background layers */}
      <div className="ambient-glow cyan" aria-hidden />
      <div className="ambient-glow violet" aria-hidden />
      <div className="ambient-glow amber" aria-hidden />
      <div className="digital-grid" aria-hidden />
      <div className="digital-scanline" aria-hidden />

      <TopBar />

      <main className="relative z-10">
        <HeroSection />
        <div className="section-divider" />
        <RoadmapSection />
        <div className="section-divider" />
        <ValueStreamMatrix />
        <div className="section-divider" />
        <FeaturedTalks />
        <div className="section-divider" />
        <PastSpeakersWall />
      </main>

      <FooterSection />
    </div>
  );
}
