import { cn } from "@/lib/utils";
import { BellaButton } from "./BellaButton";
import { motion } from "framer-motion";

interface BellaCTAProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  primaryAction: string;
  secondaryAction?: string;
  variant?: "centered" | "inline" | "cinematic";
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export function BellaCTA({
  title,
  description,
  primaryAction,
  secondaryAction,
  variant = "centered",
  onPrimaryClick,
  onSecondaryClick,
  className,
  ...props
}: BellaCTAProps) {
  return (
    <div
      className={cn(
        "rounded-lg overflow-hidden border border-border/50",
        {
          "text-center py-16 px-6 md:px-12 bg-secondary/30": variant === "centered",
          "flex flex-col md:flex-row items-center justify-between py-8 px-6 md:px-12 bg-card": variant === "inline",
          "text-center py-24 px-6 md:px-12 bg-background relative": variant === "cinematic",
        },
        className
      )}
      {...props}
    >
      {variant === "cinematic" && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      )}
      
      <div className={cn("relative z-10", { "md:max-w-2xl mx-auto": variant !== "inline" })}>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={cn("font-serif font-medium tracking-tight", {
            "text-3xl md:text-4xl mb-4": variant !== "cinematic",
            "text-4xl md:text-6xl mb-6 text-primary": variant === "cinematic"
          })}
        >
          {title}
        </motion.h2>
        
        {description && (
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={cn("text-muted-foreground text-lg mb-8", {
              "md:mb-0 max-w-xl": variant === "inline",
            })}
          >
            {description}
          </motion.p>
        )}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className={cn("flex flex-col sm:flex-row items-center gap-4 relative z-10", {
          "justify-center": variant !== "inline",
        })}
      >
        <BellaButton 
          size="lg" 
          variant={variant === "cinematic" ? "cinematic" : "default"}
          onClick={onPrimaryClick}
          data-testid="button-cta-primary"
        >
          {primaryAction}
        </BellaButton>
        {secondaryAction && (
          <BellaButton 
            size="lg" 
            variant="ghost" 
            onClick={onSecondaryClick}
            data-testid="button-cta-secondary"
          >
            {secondaryAction}
          </BellaButton>
        )}
      </motion.div>
    </div>
  );
}
