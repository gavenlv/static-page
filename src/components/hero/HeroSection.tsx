import { useEffect, useState } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import LiveCounter from "./LiveCounter";
import MonoLabel from "../ui/MonoLabel";
import Panel from "../ui/Panel";

export default function HeroSection() {
  const [typed, setTyped] = useState("");
  const full = "ROADMAP_2026";
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 90);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setCursor((c) => !c), 520);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative pt-16 md:pt-24 pb-20 md:pb-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10">
          {/* LEFT: Big title + meta */}
          <div className="col-span-12 lg:col-span-8 space-y-8 animate-fade-up">
            <MonoLabel
              prefix="//"
              index="INIT"
              variant="cyan"
              className="text-xs"
            >
              <span className="text-neon-cyan">SYSTEM</span> · ENGINEER
              COMMUNITY · v2.4
            </MonoLabel>

            <h1 className="font-mono font-semibold leading-[0.95] tracking-tight text-[44px] sm:text-6xl md:text-7xl lg:text-[88px]">
              <span className="block text-text-primary">From local</span>
              <span className="block">
                <span className="text-text-secondary">talks</span>{" "}
                <span className="text-neon-cyan">→</span>{" "}
                <span className="text-gradient-mix">global patterns</span>
              </span>
              <span className="block text-text-secondary text-2xl md:text-3xl lg:text-4xl mt-4 font-normal">
                A four-layer roadmap of how an idea{" "}
                <span className="text-neon-amber">travels</span> across teams,
                value streams, and continents.
              </span>
            </h1>

            <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
              Every engineer community — small, weekly, sometimes messy — feeds
              the next level. The strongest talks are curated{" "}
              <span className="text-neon-cyan">upward</span> until they reach
              the cross-location stage. This is the map of that flow.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#roadmap"
                className="group inline-flex items-center gap-2 px-5 py-3 bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan font-mono text-xs uppercase tracking-[0.22em] hover:bg-neon-cyan/20 hover:border-neon-cyan transition-colors"
              >
                <span>Open the roadmap</span>
                <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
              </a>
              <a
                href="#speakers"
                className="inline-flex items-center gap-2 px-5 py-3 border border-line text-text-secondary font-mono text-xs uppercase tracking-[0.22em] hover:text-text-primary hover:border-line-strong transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Past speakers archive</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Status / live counters panel */}
          <div className="col-span-12 lg:col-span-4 lg:pt-4 animate-fade-up [animation-delay:160ms]">
            <Panel
              variant="cyan"
              clip="tr-bl"
              corner
              className="p-6 lg:p-7 space-y-6"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em]">
                <span className="text-text-muted">// QUARTER.STATUS</span>
                <span className="flex items-center gap-2 text-neon-green">
                  <span className="status-dot" /> LIVE
                </span>
              </div>

              <div className="font-mono text-text-secondary text-sm leading-relaxed">
                <span className="text-text-muted">$</span> tail -f
                <span className="text-neon-cyan"> roadmap.log</span>
                <br />
                <span className="text-text-primary">{typed}</span>
                <span
                  className={`inline-block w-2.5 h-4 align-middle ml-1 ${
                    cursor ? "bg-neon-cyan" : "bg-transparent"
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-2 border-t border-line/60">
                <LiveCounter
                  label="Talks this quarter"
                  value={184}
                  variant="cyan"
                  delay={300}
                />
                <LiveCounter
                  label="Active communities"
                  value={9}
                  variant="violet"
                  delay={450}
                />
                <LiveCounter
                  label="Locations"
                  value={6}
                  variant="amber"
                  delay={600}
                />
                <LiveCounter
                  label="Curated this year"
                  value={24}
                  variant="green"
                  delay={750}
                />
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </section>
  );
}
