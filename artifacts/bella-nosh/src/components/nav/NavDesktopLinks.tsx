import { cn } from "@/lib/utils";

interface NavLink {
  label: string;
  anchor: string;
}

interface NavDesktopLinksProps {
  links: NavLink[];
  activeAnchor: string;
  onLinkClick: (anchor: string) => void;
}

export function NavDesktopLinks({ links, activeAnchor, onLinkClick }: NavDesktopLinksProps) {
  return (
    <nav
      className="hidden md:flex items-center gap-7 lg:gap-9"
      aria-label="Primary navigation"
    >
      {links.map((link) => {
        const isActive = activeAnchor === link.anchor;
        return (
          <button
            key={link.anchor}
            onClick={() => onLinkClick(link.anchor)}
            data-testid={`nav-link-${link.anchor}`}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "relative group text-[11px] font-medium tracking-[0.14em] uppercase",
              "transition-colors duration-200 focus:outline-none whitespace-nowrap",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {link.label}
            <span
              className={cn(
                "absolute -bottom-1 left-0 w-full h-px bg-primary",
                "transition-transform duration-300 origin-left",
                isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              )}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </nav>
  );
}
