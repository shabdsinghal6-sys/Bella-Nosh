import { QUICK_ACTIONS } from "./footerData";
import { cn } from "@/lib/utils";

export function FooterQuickActions() {
  return (
    <div
      data-testid="footer-quick-actions"
      className="mb-12 md:mb-14"
    >
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium mb-4">
        Quick Actions
      </p>

      {/* Horizontal scroll on mobile, wraps on desktop */}
      <div
        className="flex gap-2.5 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        role="list"
        aria-label="Quick contact and navigation actions"
      >
        {QUICK_ACTIONS.map((action) => {
          const isExternal = action.href.startsWith("http") || action.href.startsWith("tel");
          return (
            <a
              key={action.id}
              href={action.href}
              target={action.href.startsWith("http") ? "_blank" : undefined}
              rel={action.href.startsWith("http") ? "noopener noreferrer" : undefined}
              role="listitem"
              data-testid={`quick-action-${action.id}`}
              aria-label={action.label}
              className={cn(
                "flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all focus:outline-none",
                action.primary
                  ? "bg-primary text-background hover:bg-primary/90 border border-primary"
                  : "bg-white/4 text-muted-foreground border border-white/10 hover:border-primary/30 hover:text-foreground"
              )}
            >
              <span aria-hidden="true">{action.icon}</span>
              {action.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
