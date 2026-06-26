import { cn } from "@/lib/utils";

interface MonoLabelProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "cyan" | "violet" | "amber" | "green" | "pink";
  prefix?: string;
  index?: string;
}

const variantMap: Record<NonNullable<MonoLabelProps["variant"]>, string> = {
  default: "text-text-secondary",
  cyan: "text-neon-cyan",
  violet: "text-neon-violet",
  amber: "text-neon-amber",
  green: "text-neon-green",
  pink: "text-neon-pink",
};

export default function MonoLabel({
  children,
  className,
  variant = "default",
  prefix = "//",
  index,
}: MonoLabelProps) {
  return (
    <div
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.22em] flex items-center gap-2",
        variantMap[variant],
        className,
      )}
    >
      <span className="opacity-60">{prefix}</span>
      {index && <span className="opacity-90">{index}</span>}
      <span className="opacity-90">{children}</span>
    </div>
  );
}
