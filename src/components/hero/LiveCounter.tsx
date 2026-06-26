import { useEffect, useState } from "react";
import { useCountUp } from "@/hooks/useCountUp";

interface LiveCounterProps {
  label: string;
  value: number;
  suffix?: string;
  variant?: "cyan" | "violet" | "amber" | "green";
  delay?: number;
}

const variantMap = {
  cyan: "text-neon-cyan",
  violet: "text-neon-violet",
  amber: "text-neon-amber",
  green: "text-neon-green",
};

const barMap = {
  cyan: "bg-neon-cyan",
  violet: "bg-neon-violet",
  amber: "bg-neon-amber",
  green: "bg-neon-green",
};

function useStateDelayed(delay: number): boolean {
  const [v, setV] = useState(delay === 0);
  useEffect(() => {
    if (delay === 0) return;
    const t = setTimeout(() => setV(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return v;
}

export default function LiveCounter({
  label,
  value,
  suffix = "",
  variant = "cyan",
  delay = 0,
}: LiveCounterProps) {
  const start = useStateDelayed(delay);
  const n = useCountUp(value, 1600, start);

  return (
    <div className="relative">
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-muted mb-2">
        {label}
      </div>
      <div className="flex items-baseline gap-1">
        <span
          className={`font-mono text-3xl md:text-4xl font-semibold tabular-nums ${variantMap[variant]}`}
        >
          {n.toLocaleString()}
        </span>
        {suffix && (
          <span className="font-mono text-sm text-text-secondary">{suffix}</span>
        )}
      </div>
      <div className="mt-2 h-px bg-line relative overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 ${barMap[variant]} animate-pulse-glow`}
          style={{ width: "100%", opacity: 0.7 }}
        />
      </div>
    </div>
  );
}
