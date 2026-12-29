import Image from "next/image";
import type { CSSProperties } from "react";
import SIZES from "@/lib/image-sizes.json";

const dims = SIZES as unknown as Record<string, [number, number]>;

/** How wide an image shows on screen, so phones download a small copy. */
export const SHOW = {
  /* these fill a phone from side to side; two thirds of it asks for a copy twice as sharp as the screen is wide, not three times */
  screen: "(max-width: 639px) 66vw, 660px",
  half: "(max-width: 639px) 94vw, 620px",
  card: "(max-width: 639px) 48vw, (max-width: 999px) 32vw, 380px",
  wide: "(max-width: 639px) 66vw, 520px",
  piece: "(max-width: 639px) 30vw, 180px",
  thumb: "96px",
} as const;

/** Width and height of an image under public/assets ("img/products/swab.webp"). */
export function imageSize(src: string): [number, number] {
  const d = dims[src];
  if (!d) throw new Error(`Unknown image ${src}: run "npm run images"`);
  return d;
}

/**
 * An image from public/assets with its real width and height, served at the size the screen needs.
 * `eager` is for the first image on a page: loaded at once, ahead of the others.
 */
export function Img({
  src, alt, className, show = SHOW.half, eager = false, preload = false, original = false, on, style,
}: {
  src: string; alt: string; className?: string; show?: string; eager?: boolean; preload?: boolean;
  /** serve the file as it is (small logos) */
  original?: boolean;
  /** one of several photos in the same place: whether it is the one to see */
  on?: boolean; style?: CSSProperties;
}) {
  const [w, h] = imageSize(src);
  return (
    <Image
      src={`/assets/${src}`} width={w} height={h} alt={alt} className={className} style={style}
      sizes={original ? undefined : show} unoptimized={original} quality={85}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} preload={preload || undefined} data-on={on || undefined}
    />
  );
}
