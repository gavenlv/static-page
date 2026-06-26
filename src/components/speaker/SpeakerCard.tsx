import { MapPin } from "lucide-react";
import type { Speaker } from "@/data/speakers";

const colorByStream: Record<string, { text: string; dot: string; ring: string; tag: string }> = {
  cyan: {
    text: "text-neon-cyan",
    dot: "bg-neon-cyan",
    ring: "group-hover:border-neon-cyan/70",
    tag: "text-neon-cyan border-neon-cyan/40",
  },
  violet: {
    text: "text-neon-violet",
    dot: "bg-neon-violet",
    ring: "group-hover:border-neon-violet/70",
    tag: "text-neon-violet border-neon-violet/40",
  },
  amber: {
    text: "text-neon-amber",
    dot: "bg-neon-amber",
    ring: "group-hover:border-neon-amber/70",
    tag: "text-neon-amber border-neon-amber/40",
  },
};

const scopeMap: Record<string, { label: string; tier: string }> = {
  Team: { label: "Team", tier: "L1" },
  VS: { label: "VS", tier: "L2" },
  "Cross-VS": { label: "Cross-VS", tier: "L3" },
  "Cross-Location": { label: "Global", tier: "L4" },
};

interface SpeakerCardProps {
  speaker: Speaker;
}

export default function SpeakerCard({ speaker }: SpeakerCardProps) {
  const c = colorByStream[speaker.streamColor] ?? colorByStream.cyan;
  const scope = scopeMap[speaker.scope];

  return (
    <article
      className={`group relative h-full panel border border-line p-4 flex flex-col gap-3 hover-sweep transition-colors ${c.ring}`}
    >
      {/* corner label */}
      <div className="absolute top-2 right-2 font-mono text-[9px] uppercase tracking-[0.22em] text-text-dim">
        {scope.tier}
      </div>

      {/* avatar + identity */}
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 shrink-0">
          <div
            className={`absolute -inset-0.5 rounded-full opacity-50 blur-md ${c.dot}`}
            aria-hidden
          />
          <img
            src={speaker.avatar}
            alt={speaker.name}
            loading="lazy"
            className="relative w-12 h-12 rounded-full border border-line object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-mono text-sm font-semibold text-text-primary truncate">
            {speaker.name}
          </div>
          <div
            className={`font-mono text-[10px] uppercase tracking-[0.2em] ${c.text} truncate`}
          >
            {speaker.stream}
          </div>
        </div>
      </div>

      {/* topic */}
      <p className="text-sm text-text-secondary leading-snug min-h-[3.2em] line-clamp-3">
        {speaker.topic}
      </p>

      {/* footer meta */}
      <div className="mt-auto pt-3 border-t border-line/60 space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="flex items-center gap-1.5 text-text-secondary">
            <MapPin className="w-3 h-3" />
            {speaker.location}
          </span>
          <span className="text-text-muted">{speaker.date.replace(/^202[5-6]\s·\s/, "")}</span>
        </div>
        <div className="flex items-center justify-between">
          <span
            className={`font-mono text-[9px] uppercase tracking-[0.22em] px-1.5 py-0.5 border ${c.tag}`}
          >
            {scope.label}
          </span>
          <span className="font-mono text-[10px] text-text-muted">
            {speaker.duration}
          </span>
        </div>
      </div>
    </article>
  );
}
