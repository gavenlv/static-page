import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

interface PanelProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "cyan" | "violet" | "amber";
  clip?: "tl-br" | "tr-bl" | "none";
  corner?: boolean;
  hoverSweep?: boolean;
  style?: CSSProperties;
}

export default function Panel({
  children,
  className,
  variant = "default",
  clip = "none",
  corner = false,
  hoverSweep = false,
  style,
}: PanelProps) {
  return (
    <div
      style={style}
      className={cn(
        "relative",
        variant === "default" && "panel",
        variant === "cyan" && "panel gradient-border gradient-border-cyan",
        variant === "violet" && "panel gradient-border gradient-border-violet",
        variant === "amber" && "panel gradient-border gradient-border-amber",
        clip === "tl-br" && "panel-clip",
        clip === "tr-bl" && "panel-clip-r",
        corner && "corner-marks",
        hoverSweep && "hover-sweep",
        className,
      )}
    >
      {corner && (
        <>
          <span className="cm-bl" />
          <span className="cm-br" />
        </>
      )}
      {children}
    </div>
  );
}
