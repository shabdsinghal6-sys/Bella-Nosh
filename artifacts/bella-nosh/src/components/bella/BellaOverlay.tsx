import { cn } from "@/lib/utils";

interface BellaOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "gradient-dark" | "gradient-light" | "glass" | "solid-dark";
}

export function BellaOverlay({ className, variant = "gradient-dark", ...props }: BellaOverlayProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 z-10 pointer-events-none transition-all duration-500",
        {
          "bg-gradient-to-t from-background via-background/40 to-transparent": variant === "gradient-dark",
          "bg-gradient-to-t from-white/90 via-white/40 to-transparent": variant === "gradient-light",
          "bg-background/20 backdrop-blur-sm": variant === "glass",
          "bg-background/60": variant === "solid-dark",
        },
        className
      )}
      {...props}
    />
  );
}
