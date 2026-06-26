import { MapPin, Users } from "lucide-react";
import { valueStreams, allLocations } from "@/data/valueStreams";
import MonoLabel from "../ui/MonoLabel";
import Panel from "../ui/Panel";
import SectionHeader from "../ui/SectionHeader";

const colorByStream: Record<string, { text: string; dot: string; border: string; bar: string }> = {
  cyan: {
    text: "text-neon-cyan",
    dot: "bg-neon-cyan",
    border: "border-neon-cyan/30 hover:border-neon-cyan/70",
    bar: "from-neon-cyan/40 to-transparent",
  },
  violet: {
    text: "text-neon-violet",
    dot: "bg-neon-violet",
    border: "border-neon-violet/30 hover:border-neon-violet/70",
    bar: "from-neon-violet/40 to-transparent",
  },
  amber: {
    text: "text-neon-amber",
    dot: "bg-neon-amber",
    border: "border-neon-amber/30 hover:border-neon-amber/70",
    bar: "from-neon-amber/40 to-transparent",
  },
};

export default function ValueStreamMatrix() {
  const colCount = allLocations.length;
  const gridStyle = {
    gridTemplateColumns: `minmax(180px, 0.9fr) repeat(${colCount}, minmax(140px, 1fr))`,
  };

  return (
    <section id="streams" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
        <SectionHeader
          index="02"
          label="Value Streams × Locations"
          title="Every cell is a small engineer community."
          description="A two-axis map. Rows are value streams — the long-lived ownership boundaries. Columns are locations. Each populated cell hosts its own community with its own lead and its own next talk."
          variant="default"
        />

        {/* Matrix */}
        <div className="mt-14 overflow-x-auto pb-4 -mx-2 px-2 scrollbar-thin">
          <div className="min-w-[1080px]">
            {/* Column header row */}
            <div className="grid items-end gap-2.5" style={gridStyle}>
              <div className="pb-3">
                <MonoLabel prefix="//" index="AXIS.Y" variant="default">
                  Value stream ↓
                </MonoLabel>
              </div>
              {allLocations.map((loc) => (
                <div
                  key={loc}
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-secondary pb-3 flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span className="text-neon-cyan/80">//</span>
                  <MapPin className="w-3 h-3 text-neon-cyan shrink-0" />
                  <span className="truncate">{loc}</span>
                </div>
              ))}
            </div>

            {/* Rows */}
            <div className="space-y-3">
              {valueStreams.map((vs, rowIdx) => {
                const c = colorByStream[vs.color];
                return (
                  <div
                    key={vs.id}
                    className="grid items-stretch gap-2.5 animate-fade-up"
                    style={{ ...gridStyle, animationDelay: `${rowIdx * 100}ms` }}
                  >
                    {/* row label */}
                    <Panel
                      className={`p-4 flex flex-col justify-between border-l-2 ${c.border}`}
                      hoverSweep
                    >
                      <div className="space-y-2">
                        <MonoLabel
                          prefix=""
                          index={vs.code}
                          variant={
                            vs.color === "cyan"
                              ? "cyan"
                              : vs.color === "violet"
                              ? "violet"
                              : "amber"
                          }
                        >
                          STREAM
                        </MonoLabel>
                        <div className="font-mono text-base font-semibold text-text-primary leading-tight">
                          {vs.name}
                        </div>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed mt-2 line-clamp-2">
                        {vs.tagline}
                      </p>
                      <div
                        className={`mt-3 h-px bg-gradient-to-r ${c.bar}`}
                        aria-hidden
                      />
                    </Panel>

                    {/* location cells */}
                    {allLocations.map((loc) => {
                      const community = vs.communities[loc];
                      const isEmpty = !community;
                      return (
                        <div key={loc} className="relative h-full">
                          {community ? (
                            <Panel
                              variant={vs.color}
                              hoverSweep
                              className={`p-3.5 h-full flex flex-col gap-2.5 ${c.border}`}
                            >
                              <div className="flex items-center justify-between">
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${c.dot} shadow-[0_0_8px_currentColor]`}
                                />
                                <MonoLabel
                                  prefix=""
                                  index={`// ${loc.slice(0, 3).toUpperCase()}`}
                                  variant={
                                    vs.color === "cyan"
                                      ? "cyan"
                                      : vs.color === "violet"
                                      ? "violet"
                                      : "amber"
                                  }
                                >
                                  ACTIVE
                                </MonoLabel>
                              </div>

                              <div>
                                <div
                                  className={`font-mono text-[13px] font-semibold ${c.text} leading-tight line-clamp-1`}
                                >
                                  {community.name}
                                </div>
                                <div className="font-mono text-[10px] text-text-muted mt-1 flex flex-wrap gap-x-1">
                                  <span className="opacity-70">Lead:</span>
                                  <span className="text-text-secondary">
                                    {community.lead}
                                  </span>
                                </div>
                              </div>

                              <div className="space-y-1.5 pt-2 border-t border-line/50">
                                <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-muted">
                                  Next talk
                                </div>
                                <p className="text-[12px] text-text-primary leading-snug line-clamp-3 min-h-[3.2em]">
                                  {community.nextTalk}
                                </p>
                                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-text-secondary">
                                  <span className="text-neon-amber/90 truncate">
                                    {community.nextDate}
                                  </span>
                                  <span className="flex items-center gap-1 text-text-muted shrink-0 ml-2">
                                    <Users className="w-3 h-3" />
                                    {community.members}
                                  </span>
                                </div>
                              </div>
                            </Panel>
                          ) : (
                            <div className="h-full panel border-dashed border-line/60 p-3.5 flex items-center justify-center">
                              <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-dim text-center leading-relaxed">
                                — no local pod —
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* legend */}
        <div className="mt-8 flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.25em] text-text-secondary">
          <span className="text-text-muted">// LEGEND</span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-neon-cyan shadow-[0_0_8px_currentColor]" />
            Platform Infra
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-neon-violet shadow-[0_0_8px_currentColor]" />
            Data & AI
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-neon-amber shadow-[0_0_8px_currentColor]" />
            Developer Experience
          </span>
        </div>
      </div>
    </section>
  );
}
