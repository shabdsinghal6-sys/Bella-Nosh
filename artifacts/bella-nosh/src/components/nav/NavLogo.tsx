import { cn } from "@/lib/utils";

interface NavLogoProps {
  scrolled: boolean;
  onClick: () => void;
}

export function NavLogo({ scrolled, onClick }: NavLogoProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Back to top"
      data-testid="nav-logo"
      className="group flex flex-col gap-0 focus:outline-none z-50 relative shrink-0"
    >
      <span
        className={cn(
          "font-serif tracking-tighter leading-none transition-all duration-300",
          scrolled ? "text-xl" : "text-2xl",
          "text-foreground group-hover:text-primary"
        )}
      >
        Bella Nosh
      </span>
      <span
        className={cn(
          "text-primary font-medium tracking-[0.2em] uppercase transition-all duration-300 leading-none",
          scrolled ? "text-[8px] opacity-0 max-h-0" : "text-[9px] opacity-60 mt-0.5"
        )}
      >
        Dining · Lounge · Events
      </span>
    </button>
  );
}
