import { speakers } from "@/data/speakers";
import MonoLabel from "../ui/MonoLabel";
import SectionHeader from "../ui/SectionHeader";
import SpeakerCard from "../speaker/SpeakerCard";

const scopeOrder: Record<string, number> = {
  Team: 1,
  VS: 2,
  "Cross-VS": 3,
  "Cross-Location": 4,
};

export default function PastSpeakersWall() {
  const sorted = [...speakers].sort((a, b) => {
    const da = new Date(a.date).getTime();
    const db = new Date(b.date).getTime();
    return db - da;
  });

  return (
    <section id="speakers" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
        <SectionHeader
          index="04"
          label="Past Speakers Archive"
          title="The people who actually shipped the talk."
          description="Every person who got on stage — team-local, value stream, or cross-location. Click any card to see the abstract, the recording, and the slides."
          variant="amber"
          right={
            <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-text-secondary">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-neon-cyan rounded-full" />
                Platform
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-neon-violet rounded-full" />
                Data
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-neon-amber rounded-full" />
                DevEx
              </span>
            </div>
          }
        />

        {/* counts strip */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.25em] text-text-muted border-y border-line/60 py-3">
          <span>
            <span className="text-text-secondary">Total · </span>
            <span className="text-text-primary text-sm font-semibold">
              {speakers.length}
            </span>
          </span>
          {(["Team", "VS", "Cross-VS", "Cross-Location"] as const).map((s) => (
            <span key={s}>
              <span className="text-text-secondary">{s} · </span>
              <span className="text-text-primary text-sm font-semibold">
                {speakers.filter((sp) => sp.scope === s).length}
              </span>
            </span>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {sorted.map((sp, idx) => (
            <div
              key={sp.id}
              className="animate-fade-up"
              style={{ animationDelay: `${(idx % 18) * 50}ms` }}
            >
              <SpeakerCard speaker={sp} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
