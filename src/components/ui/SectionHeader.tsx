import MonoLabel from "./MonoLabel";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  right?: React.ReactNode;
  className?: string;
  variant?: "cyan" | "violet" | "amber" | "default";
}

const colorMap = {
  cyan: "text-gradient-cyan" as const,
  violet: "" as const,
  amber: "" as const,
  default: "text-text-primary" as const,
};

export default function SectionHeader({
  index,
  label,
  title,
  description,
  right,
  className,
  variant = "default",
}: SectionHeaderProps) {
  return (
    <div className={cn("flex items-end justify-between gap-6 flex-wrap", className)}>
      <div className="space-y-3 max-w-3xl">
        <MonoLabel
          index={index}
          variant={variant === "default" ? "cyan" : variant}
        >
          {label}
        </MonoLabel>
        <h2
          className={cn(
            "font-mono text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight",
            variant === "cyan" ? colorMap.cyan : colorMap[variant],
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="text-text-secondary text-base md:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}
