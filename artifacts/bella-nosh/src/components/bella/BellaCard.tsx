import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

export interface BellaCardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "minimal" | "interactive";
}

const BellaCard = forwardRef<HTMLDivElement, BellaCardProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref as any}
        whileHover={variant === "interactive" ? { y: -4 } : {}}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={cn(
          "rounded-lg overflow-hidden flex flex-col",
          {
            "bg-card border border-border shadow-sm": variant === "default" || variant === "interactive",
            "bg-transparent": variant === "minimal",
          },
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
BellaCard.displayName = "BellaCard";

const BellaCardHeader = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
BellaCardHeader.displayName = "BellaCardHeader";

const BellaCardTitle = forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-serif leading-none tracking-tight text-foreground",
      className
    )}
    {...props}
  />
));
BellaCardTitle.displayName = "BellaCardTitle";

const BellaCardDescription = forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground leading-relaxed", className)}
    {...props}
  />
));
BellaCardDescription.displayName = "BellaCardDescription";

const BellaCardContent = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0 flex-grow", className)} {...props} />
));
BellaCardContent.displayName = "BellaCardContent";

const BellaCardFooter = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0 mt-auto", className)}
    {...props}
  />
));
BellaCardFooter.displayName = "BellaCardFooter";

export {
  BellaCard,
  BellaCardHeader,
  BellaCardFooter,
  BellaCardTitle,
  BellaCardDescription,
  BellaCardContent,
};
