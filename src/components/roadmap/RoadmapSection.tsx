import { ArrowUp, Check, Circle, Clock } from "lucide-react";
import { roadmap } from "@/data/roadmap";
import MonoLabel from "../ui/MonoLabel";
import Panel from "../ui/Panel";
import SectionHeader from "../ui/SectionHeader";

const colorByLevel: Record<number, { dot: string; text: string; bar: string; ring: string }> = {
  1: {
    dot: "bg-neon-green",
    text: "text-neon-green",
    bar: "bg-neon-green/60",
    ring: "border-neon-green/40",
  },
  2: {
    dot: "bg-neon-cyan",
    text: "text-neon-cyan",
    bar: "bg-neon-cyan/60",
    ring: "border-neon-cyan/40",
  },
  3: {
    dot: "bg-neon-violet",
    text: "text-neon-violet",
    bar: "bg-neon-violet/60",
    ring: "border-neon-violet/40",
  },
  4: {
    dot: "bg-neon-amber",
    text: "text-neon-amber",
    bar: "bg-neon-amber/60",
    ring: "border-neon-amber/40",
  },
};

const statusBadge: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
  completed: {
    label: "Completed",
    icon: <Check className="w-3 h-3" />,
    cls: "text-neon-green border-neon-green/40 bg-neon-green/10",
  },
  "in-progress": {
    label: "In Progress",
    icon: <Circle className="w-3 h-3 fill-current" />,
    cls: "text-neon-cyan border-neon-cyan/40 bg-neon-cyan/10",
  },
  upcoming: {
    label: "Upcoming",
    icon: <Clock className="w-3 h-3" />,
    cls: "text-text-secondary border-line bg-ink-800/40",
  },
};

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative py-20 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
        <SectionHeader
          index="01"
          label="Roadmap"
          title="The four layers a talk travels through."
          description="Every level widens the audience. Editors at each gate pick the strongest material and re-broadcast it to the next layer up."
          variant="cyan"
          right={
            <Panel className="px-4 py-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-text-secondary">
              <span className="text-neon-cyan">↑</span>
              <span>Flow direction</span>
              <span className="opacity-50">/</span>
              <span>local → global</span>
            </Panel>
          }
        />

        <div className="mt-14 relative">
          {/* desktop vertical guide line */}
          <div
            className="hidden lg:block absolute top-2 bottom-2 w-px bg-gradient-to-b from-neon-green/40 via-neon-cyan/40 via-neon-violet/40 to-neon-amber/40"
            style={{ left: "calc((100% / 4 / 2) + 16px)" }}
            aria-hidden
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {roadmap.map((s, idx) => {
              const c = colorByLevel[s.level];
              const status = statusBadge[s.status];
              return (
                <div
                  key={s.id}
                  className="relative animate-fade-up"
                  style={{ animationDelay: `${idx * 90}ms` }}
                >
                  {/* arrow between cards (desktop) */}
                  {idx > 0 && (
                    <div
                      className="hidden lg:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 items-center justify-center bg-ink-900 border border-line rounded-full"
                      aria-hidden
                    >
                      <ArrowUp className={`w-3 h-3 ${c.text}`} />
                    </div>
                  )}

                  <Panel
                    variant={
                      s.status === "completed"
                        ? "cyan"
                        : s.status === "in-progress"
                        ? "violet"
                        : "default"
                    }
                    className={`p-5 h-full flex flex-col gap-4 ${c.ring}`}
                    hoverSweep
                  >
                    {/* header row */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${c.dot} shadow-[0_0_10px_currentColor]`}
                        />
                        <MonoLabel
                          prefix=""
                          index={s.id}
                          variant={
                            s.status === "completed"
                              ? "green"
                              : s.status === "in-progress"
                              ? "violet"
                              : "default"
                          }
                        >
                          LEVEL {s.level.toString().padStart(2, "0")}
                        </MonoLabel>
                      </div>
                      <span
                        className={`font-mono text-[9px] uppercase tracking-[0.2em] px-1.5 py-0.5 border ${status.cls} flex items-center gap-1.5`}
                      >
                        {status.icon}
                        {status.label}
                      </span>
                    </div>

                    {/* title */}
                    <div>
                      <h3
                        className={`font-mono text-xl md:text-2xl font-semibold leading-tight ${c.text}`}
                      >
                        {s.title}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-[0.22em] text-text-muted mt-1">
                        {s.subtitle}
                      </p>
                    </div>

                    {/* description */}
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {s.description}
                    </p>

                    {/* meta grid */}
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-line/60">
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-muted">
                          Cadence
                        </div>
                        <div className="font-mono text-sm text-text-primary mt-0.5">
                          {s.cadence}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-muted">
                          Scope
                        </div>
                        <div className="font-mono text-sm text-text-primary mt-0.5">
                          {s.scope}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-muted">
                          {s.metric.label}
                        </div>
                        <div
                          className={`font-mono text-2xl font-semibold mt-1 tabular-nums ${c.text}`}
                        >
                          {s.metric.value}
                        </div>
                      </div>
                    </div>
                  </Panel>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
