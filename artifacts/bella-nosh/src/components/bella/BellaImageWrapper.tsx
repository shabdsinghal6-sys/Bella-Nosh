import { cn } from "@/lib/utils";
import { BellaOverlay } from "./BellaOverlay";

interface BellaImageWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  aspectRatio?: "video" | "square" | "portrait" | "cinematic" | "auto";
  overlay?: "none" | "gradient-dark" | "gradient-light" | "glass" | "solid-dark";
  imageClassName?: string;
}

export function BellaImageWrapper({
  src,
  alt,
  aspectRatio = "auto",
  overlay = "none",
  className,
  imageClassName,
  children,
  ...props
}: BellaImageWrapperProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden group w-full",
        {
          "aspect-video": aspectRatio === "video",
          "aspect-square": aspectRatio === "square",
          "aspect-[3/4]": aspectRatio === "portrait",
          "aspect-[21/9]": aspectRatio === "cinematic",
        },
        className
      )}
      {...props}
    >
      <img
        src={src}
        alt={alt}
        className={cn(
          "w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105",
          imageClassName
        )}
        loading="lazy"
        decoding="async"
        style={{ willChange: "transform" }}
      />
      {overlay !== "none" && <BellaOverlay variant={overlay} />}
      {children && (
        <div className="absolute inset-0 z-20 flex flex-col p-6">
          {children}
        </div>
      )}
    </div>
  );
}
