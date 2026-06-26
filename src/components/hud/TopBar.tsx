import { useEffect, useState } from "react";
import { Activity } from "lucide-react";

const formatTime = (d: Date) => {
  const h = d.getUTCHours().toString().padStart(2, "0");
  const m = d.getUTCMinutes().toString().padStart(2, "0");
  const s = d.getUTCSeconds().toString().padStart(2, "0");
  return `${h}:${m}:${s}`;
};

const formatDate = (d: Date) =>
  d.toUTCString().split(" ").slice(1, 4).join(" ").toUpperCase();

export default function TopBar() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-ink-950/70 border-b border-line">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-14 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] uppercase text-text-secondary">
        <div className="flex items-center gap-6">
          <a href="#top" className="flex items-center gap-2 group">
            <span className="relative flex items-center justify-center w-6 h-6 border border-neon-cyan/60 group-hover:border-neon-cyan transition-colors">
              <Activity
                className="w-3 h-3 text-neon-cyan"
                strokeWidth={2.5}
              />
            </span>
            <span className="text-text-primary font-semibold">
              ENG<span className="text-neon-cyan">//</span>COMMUNITY
            </span>
          </a>
          <span className="hidden md:inline opacity-50">/</span>
          <span className="hidden md:inline opacity-70">ROADMAP</span>
        </div>

        <nav className="hidden lg:flex items-center gap-7">
          <a href="#roadmap" className="hover:text-neon-cyan transition-colors">
            <span className="opacity-50 mr-1.5">01</span>Roadmap
          </a>
          <a href="#streams" className="hover:text-neon-cyan transition-colors">
            <span className="opacity-50 mr-1.5">02</span>Streams
          </a>
          <a
            href="#featured"
            className="hover:text-neon-cyan transition-colors"
          >
            <span className="opacity-50 mr-1.5">03</span>Featured
          </a>
          <a
            href="#speakers"
            className="hover:text-neon-cyan transition-colors"
          >
            <span className="opacity-50 mr-1.5">04</span>Speakers
          </a>
        </nav>

        <div className="flex items-center gap-5">
          <div className="hidden sm:flex items-center gap-2">
            <span className="status-dot" />
            <span className="text-neon-green/90">SYS_ONLINE</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="opacity-50">UTC</span>
            <span className="text-text-primary tabular-nums">
              {formatTime(now)}
            </span>
          </div>
          <div className="hidden xl:block opacity-50">
            {formatDate(now)}
          </div>
          <div className="opacity-60 hidden sm:block">V · 2.4.0</div>
        </div>
      </div>
    </header>
  );
}
