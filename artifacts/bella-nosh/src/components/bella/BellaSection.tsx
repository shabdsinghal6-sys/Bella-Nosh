import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface BellaSectionProps extends HTMLMotionProps<"section"> {
  variant?: "full-bleed" | "contained" | "split";
  containerClassName?: string;
}

export function BellaSection({
  className,
  containerClassName,
  variant = "contained",
  children,
  ...props
}: BellaSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "py-16 md:py-24",
        {
          "w-full px-0": variant === "full-bleed",
          "w-full px-4 md:px-8": variant === "contained",
        },
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "mx-auto",
          {
            "max-w-7xl": variant === "contained",
            "max-w-none": variant === "full-bleed",
            "grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center max-w-7xl": variant === "split",
          },
          containerClassName
        )}
      >
        {children}
      </div>
    </motion.section>
  );
}
