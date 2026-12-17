import Image from "next/image";
import type { CSSProperties } from "react";
import SIZES from "@/lib/image-sizes.json";

const dims = SIZES as unknown as Record<string, [number, number]>;

/** How wide an image shows on screen, so phones download a small copy. */
export const SHOW = {
  hero: "(max-width: 860px) 100vw, 680px",
  art: "(max-width: 860px) 100vw, 620px",
  photo: "100vw",
  half: "(max-width: 700px) 100vw, 720px",
  card: "(max-width: 640px) 50vw, 300px",
  size: "(max-width: 640px) 50vw, 420px",
  wide: "(max-width: 640px) 100vw, 520px",
  circle: "(max-width: 640px) 60vw, 280px",
  tile: "(max-width: 640px) 70vw, 420px",
  piece: "(max-width: 640px) 30vw, 180px",
  thumb: "96px",
} as const;

/** Width and height of an image under public/assets ("img/products/swab.webp"). */
export function imageSize(src: string): [number, number] {
  const d = dims[src];
  if (!d) throw new Error(`Unknown image ${src}: run "npm run images"`);
  return d;
}

/** Product photos shot on white melt into their tinted tile. */
export const whiteOn = (p: { white?: boolean }) => (p.white ? "img-white" : undefined);

/**
 * An image from public/assets with its real width and height, served at the size the screen needs.
 * `eager` is for the first image on a page: loaded at once, ahead of the others.
 */
export function Img({
  src, alt, className, show = SHOW.half, eager = false, preload = false, original = false, style,
}: {
  src: string; alt: string; className?: string; show?: string; eager?: boolean; preload?: boolean;
  /** serve the file as it is (small logos) */
  original?: boolean; style?: CSSProperties;
}) {
  const [w, h] = imageSize(src);
  return (
    <Image
      src={`/assets/${src}`} width={w} height={h} alt={alt} className={className} style={style}
      sizes={original ? undefined : show} unoptimized={original} quality={85}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} preload={preload || undefined}
    />
  );
}
