import { cn } from "@/lib/utils";

interface HeroBackgroundProps {
  src: string;
  alt: string;
  /**
   * Optional autoplay-muted video URL.
   * When provided the video plays in a loop; the image is shown as poster/fallback.
   */
  videoUrl?: string;
  videoUrlMobile?: string;
}

export function HeroBackground({ src, alt, videoUrl, videoUrlMobile }: HeroBackgroundProps) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
      {videoUrl ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={src}
          className="w-full h-full object-cover object-center"
          aria-hidden="true"
        >
          {/* Mobile-optimised source first if provided */}
          {videoUrlMobile && (
            <source src={videoUrlMobile} type="video/mp4" media="(max-width: 768px)" />
          )}
          <source src={videoUrl} type="video/mp4" />
          {/* Fallback image if video not supported */}
          <img src={src} alt={alt} className="w-full h-full object-cover object-center" />
        </video>
      ) : (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-center animate-ken-burns"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      )}

      {/* Base dark layer */}
      <div className="absolute inset-0 bg-black/52" />

      {/* Warm cinematic vignette — edges darker, centre lighter */}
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
