import { cn } from "@/lib/utils";

interface BellaSectionHeaderProps {
  eyebrow: string;
  headline: React.ReactNode;
  headingClassName?: string;
  className?: string;
}

/**
 * Reusable section header: eyebrow label + serif h2 headline.
 * Wrap in a motion.div with whileInView at the call site if animation is needed.
 */
export function BellaSectionHeader({
  eyebrow,
  headline,
  headingClassName,
  className,
}: BellaSectionHeaderProps) {
  return (
    <div className={className}>
      <p className="text-primary text-[11px] font-medium uppercase tracking-widest mb-3">
        {eyebrow}
      </p>
      <h2
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-serif leading-tight",
          headingClassName
        )}
      >
        {headline}
      </h2>
    </div>
  );
}
