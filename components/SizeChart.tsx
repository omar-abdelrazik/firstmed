"use client";
import type { CSSProperties } from "react";
import { Img, SHOW } from "./Img";
import type { GroupView } from "@/lib/items";
import { i18n, type Lang } from "@/lib/i18n";

export type Drawn = "right-pro" | "pads";
export const isDrawn = (id: string): id is Drawn => id === "right-pro" || id === "pads";
/** "10x18" out of "right-pro:10x18" */
const sizeOf = (id: string) => id.split(":")[1].split("x").map(Number) as [number, number];

/** A product's sizes side by side on one line, drawn to one scale: the adhesive dressing as a drawing, the absorbent one from its own photos. Touch one to choose it. */
export function SizeChart({ lang, g, at, onPick }: { lang: Lang; g: GroupView; at: string; onPick: (id: string) => void }) {
  const { t } = i18n(lang), all = g.rows.map((r) => ({ r, s: sizeOf(r.id) })), tall = Math.max(...all.map(({ s }) => s[1])), wide = Math.max(...all.map(({ s }) => s[0]));
  return (
    <div className="chart" style={{ "--tall": tall, "--wide": wide, "--n": all.length } as CSSProperties} role="group" aria-label={g.name + t(", sizes", "، المقاسات")}>
      <div className="ruler" aria-hidden="true">{Array.from({ length: Math.floor(tall / 10) + 1 }, (_, i) => <i key={i} style={{ "--at": i * 10 } as CSSProperties}>{i * 10}</i>)}</div>
      {all.map(({ r, s: [w, h] }) => {
        const edge = w < 10 ? 14 : 24;
        return (
          <button type="button" key={r.id} className="piece" aria-pressed={r.id === at} aria-label={`${r.size}${t(", ", "، ")}${r.pack}`} style={{ "--w": w, "--h": h } as CSSProperties} onClick={() => onPick(r.id)}>
            {g.id === "pads" ? <Img src={`img/products/pad-${w}x${h}.webp`} alt="" show={SHOW.piece} /> : (
              <svg viewBox={`0 0 ${w * 10} ${h * 10}`} aria-hidden="true"><rect width={w * 10} height={h * 10} rx="8" fill="url(#weave)" /><rect x={edge} y={edge} width={w * 10 - 2 * edge} height={h * 10 - 2 * edge} rx="4" fill="url(#pad)" stroke="#E2E8E4" /></svg>
            )}
            <span>{`${w}\u202f×\u202f${h}`}</span>
          </button>
        );
      })}
    </div>
  );
}
/** The fabric and the pad every drawn dressing is filled with, once per page. */
export const ChartPaint = () => (
  <svg className="paint" aria-hidden="true"><defs>
    <pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#FCFDFC" /><circle cx="1" cy="1" r=".7" fill="#E3EAE6" /><circle cx="3" cy="3" r=".7" fill="#E3EAE6" /></pattern>
    <linearGradient id="pad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EDF2EF" /></linearGradient>
  </defs></svg>
);
