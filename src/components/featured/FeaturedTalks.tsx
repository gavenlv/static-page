import { ArrowUpRight, Calendar, Clock, Globe, Network } from "lucide-react";
import { featuredTalks } from "@/data/featuredTalks";
import MonoLabel from "../ui/MonoLabel";
import Panel from "../ui/Panel";
import SectionHeader from "../ui/SectionHeader";

const scopeBadge: Record<string, { icon: React.ReactNode; cls: string; label: string }> = {
  "Cross-Value-Stream": {
    label: "Cross-Value-Stream",
    icon: <Network className="w-3 h-3" />,
    cls: "text-neon-violet border-neon-violet/40 bg-neon-violet/10",
  },
  "Cross-Location": {
    label: "Cross-Location",
    icon: <Globe className="w-3 h-3" />,
    cls: "text-neon-cyan border-neon-cyan/40 bg-neon-cyan/10",
  },
};

const streamColor: Record<string, string> = {
  "Platform Infra": "text-neon-cyan",
  "Data & AI": "text-neon-violet",
  "Developer Experience": "text-neon-amber",
};

export default function FeaturedTalks() {
  return (
    <section
      id="featured"
      className="relative py-20 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
        <SectionHeader
          index="03"
          label="Curated / Featured Talks"
          title="What gets promoted one level up."
          description="Editors at each layer pick the strongest talks and re-broadcast them. These are the talks that survived the gauntlet this quarter."
          variant="violet"
          right={
            <Panel className="px-4 py-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-text-secondary">
              <span className="text-neon-violet">↑</span>
              <span>Level 03 & 04 · curated</span>
            </Panel>
          }
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredTalks.map((t, idx) => {
            const scope = scopeBadge[t.scope];
            return (
              <Panel
                key={t.id}
                variant={t.scope === "Cross-Location" ? "cyan" : "violet"}
                hoverSweep
                className="p-6 lg:p-7 flex flex-col gap-5 animate-fade-up"
                clip="tl-br"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* top row: index + scope badge */}
                <div className="flex items-center justify-between">
                  <MonoLabel
                    prefix=""
                    index={t.index}
                    variant={
                      t.scope === "Cross-Location" ? "cyan" : "violet"
                    }
                  >
                    FEATURED
                  </MonoLabel>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.2em] px-2 py-1 border ${scope.cls} flex items-center gap-1.5`}
                  >
                    {scope.icon}
                    {scope.label}
                  </span>
                </div>

                {/* title */}
                <h3 className="font-mono text-2xl md:text-3xl font-semibold leading-[1.15] text-text-primary">
                  {t.title}
                </h3>

                {/* abstract */}
                <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                  {t.abstract}
                </p>

                {/* meta grid */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-line/60">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-muted flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      Air
                    </div>
                    <div className="font-mono text-sm text-text-primary mt-0.5">
                      {t.date}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-muted flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      Length
                    </div>
                    <div className="font-mono text-sm text-text-primary mt-0.5">
                      {t.duration}
                    </div>
                  </div>
                </div>

                {/* tags */}
                <div className="flex flex-wrap gap-1.5">
                  {t.tags.map((tag) => (
                    <span key={tag} className="mono-tag">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* footer row: speaker + origin */}
                <div className="pt-4 border-t border-line/60 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={t.avatar}
                      alt={t.speaker}
                      loading="lazy"
                      className="w-10 h-10 rounded-full border border-line object-cover"
                    />
                    <div className="min-w-0">
                      <div className="font-mono text-sm text-text-primary truncate">
                        {t.speaker}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted truncate">
                        {t.speakerRole}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-muted">
                      Origin
                    </div>
                    <div
                      className={`font-mono text-xs ${streamColor[t.originStream] ?? "text-text-secondary"}`}
                    >
                      {t.originStream}
                    </div>
                    <div className="font-mono text-[10px] text-text-muted mt-0.5">
                      {t.originLocations.join(" · ")}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="#"
                  className="group inline-flex items-center justify-between gap-2 px-4 py-2.5 mt-1 border border-line hover:border-line-strong hover:bg-ink-800/60 transition-colors font-mono text-[11px] uppercase tracking-[0.22em] text-text-primary"
                >
                  <span>Watch the recording</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neon-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </Panel>
            );
          })}
        </div>
      </div>
    </section>
  );
}
