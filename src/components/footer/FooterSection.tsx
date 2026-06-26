import { Github, Slack, Youtube, ArrowUpRight } from "lucide-react";
import MonoLabel from "../ui/MonoLabel";

const links = [
  { label: "Handbook", desc: "Operating principles, code of conduct", icon: Github },
  { label: "Slack #eng-community", desc: "Where every talk gets announced", icon: Slack },
  { label: "YouTube archive", desc: "All recorded sessions, searchable", icon: Youtube },
];

export default function FooterSection() {
  return (
    <footer className="relative pt-16 pb-10 mt-12 border-t border-line/60">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-12 gap-8">
          {/* big statement */}
          <div className="col-span-12 lg:col-span-6 space-y-5">
            <MonoLabel prefix="//" index="JOIN" variant="cyan">
              WANT TO BE ON THIS MAP?
            </MonoLabel>
            <h2 className="font-mono text-3xl md:text-5xl font-semibold leading-[1.05] text-text-primary">
              Pick a stream. Run a 30-min talk.{" "}
              <span className="text-neon-cyan">That's it.</span>
            </h2>
            <p className="text-text-secondary max-w-xl leading-relaxed">
              No abstract review, no committee. If you shipped it, fixed it,
              broke it, or learned something — you have a talk. Editors will
              help you shape it.
            </p>
            <a
              href="#"
              className="group inline-flex items-center gap-2 px-5 py-3 bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan font-mono text-xs uppercase tracking-[0.22em] hover:bg-neon-cyan/20 hover:border-neon-cyan transition-colors"
            >
              <span>Submit a talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* link grid */}
          <div className="col-span-12 lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {links.map((l) => {
                const Icon = l.icon;
                return (
                  <a
                    key={l.label}
                    href="#"
                    className="group panel p-4 hover-sweep hover:border-line-strong transition-colors"
                  >
                    <Icon className="w-5 h-5 text-neon-cyan mb-3" />
                    <div className="font-mono text-sm text-text-primary group-hover:text-neon-cyan transition-colors">
                      {l.label}
                    </div>
                    <div className="text-xs text-text-secondary mt-1 leading-relaxed">
                      {l.desc}
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* status bar */}
        <div className="mt-12 pt-6 border-t border-line/60 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.25em] text-text-muted">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-2">
              <span className="status-dot" />
              <span className="text-neon-green/90">ALL SYSTEMS NOMINAL</span>
            </span>
            <span className="opacity-50">·</span>
            <span>BUILD · 2026.06.24</span>
            <span className="opacity-50">·</span>
            <span>v2.4.0</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <span>© 2026 · Engineering · All talks are open</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
