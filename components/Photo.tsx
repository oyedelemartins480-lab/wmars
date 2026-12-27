import { PHOTOS, src, srcSet, type PhotoKey } from "@/lib/photos";

/** Black and white until it is touched, hovered or scrolled to the middle of a phone screen. Then the colour comes in. */
export function Photo({ k, sizes, className = "", pos, eager, decorative }: { k: PhotoKey; sizes: string; className?: string; pos?: string; eager?: boolean; decorative?: boolean }) {
  return (
    <span className={`photo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src(k, 800)} srcSet={srcSet(k)} sizes={sizes} alt={decorative ? "" : PHOTOS[k].alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" style={pos ? { objectPosition: pos } : undefined} />
    </span>
  );
}
