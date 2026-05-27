import { cn } from "@/lib/utils";

interface HeroBackgroundProps {
  src: string;
  alt: string;
}

export function HeroBackground({ src, alt }: HeroBackgroundProps) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-center scale-[1.03]"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />

      {/* Base dark layer */}
      <div className="absolute inset-0 bg-black/52" />

      {/* Warm cinematic vignette — edges darker, center lighter */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 40%, transparent 0%, rgba(10,6,2,0.55) 100%)",
        }}
      />

      {/* Bottom fade — pulls content out of image */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[55%]"
        style={{
          background:
            "linear-gradient(to top, hsl(0,0%,5%) 0%, hsl(0,0%,5%,0.7) 30%, transparent 100%)",
        }}
      />

      {/* Top fade — softens nav boundary */}
      <div
        className="absolute top-0 left-0 right-0 h-40"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%)",
        }}
      />

      {/* Subtle warm colour wash — adds lounge warmth */}
      <div
        className="absolute inset-0 mix-blend-multiply opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% 80%, hsl(30,40%,18%) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
