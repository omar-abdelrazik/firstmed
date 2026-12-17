"use client";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Img, SHOW } from "./Img";
import { addHref, type Lang } from "@/lib/i18n";

/** One size, with every line the chart shows for it already written in the page's language. */
export interface SizeView {
  key: string; w: number; h: number;
  /** catalogue photo of the box, pouch and piece */
  img: string; alt: string;
  /** flattened photo of the piece itself (absorbent dressings) */
  piece?: string;
  label: string; size: string; pack: string; carton: string; boxn: string; cartonn: string;
}

export interface ChartText {
  chart: string; cm: string; size: string; box: string; carton: string; add: string; details: string; detailsHref: string;
  line?: string; name?: string; desc?: string;
}

/**
 * Sizes of one product drawn to scale, 1 cm the same length in every chart.
 * kind 'rp': adhesive dressings drawn; 'pad': absorbent dressings as flattened real photos.
 * Choosing a size swaps the catalogue photo and the box and carton lines.
 */
export function SizeChart({ lang, product, kind, catalog, start, bg, sizes, text, children }: {
  lang: Lang; product: string; kind: "rp" | "pad"; catalog: boolean; start: string; bg: string;
  sizes: SizeView[]; text: ChartText; children?: ReactNode;
}) {
  const [key, setKey] = useState(start);
  const sel = sizes.find((z) => z.key === key) ?? sizes[0];
  const rmax = kind === "rp" ? 35 : 25;
  const add = addHref(lang, `${product}:${sel.key}`);
  const photo = (
    <div className="rp-photo" style={{ "--bg": bg } as CSSProperties}>
      <Img src={sel.img} alt={sel.alt} show={SHOW.wide} />
    </div>
  );

  const chart = (
    <div className={kind === "pad" ? "rp-chart rp-chart--center" : "rp-chart"} style={{ "--rmax": rmax } as CSSProperties}
         role="group" aria-label={text.chart}>
      <div className="ruler" aria-hidden="true">
        <span className="ruler-unit">{text.cm}</span>
        <span className="ruler-scale">
          {Array.from({ length: rmax / 5 + 1 }, (_, i) => i * 5).map((n) => <i key={n} style={{ "--n": n } as CSSProperties}>{n}</i>)}
        </span>
      </div>
      {sizes.map((z) => {
        const b = z.w === 6 ? 14 : 24;
        return (
          <button key={z.key} type="button" className={kind === "pad" ? "dressing dressing--pad" : "dressing"} data-key={z.key}
                  style={{ "--w": z.w, "--h": z.h } as CSSProperties} aria-pressed={z.key === sel.key} aria-label={z.label}
                  onClick={() => setKey(z.key)}>
            {kind === "rp" ? (
              <svg viewBox={`0 0 ${z.w * 10} ${z.h * 10}`} aria-hidden="true" focusable="false">
                <rect className="d-edge" width={z.w * 10} height={z.h * 10} rx="8" fill="url(#fm-nonwoven)" />
                <rect x={b} y={b} width={z.w * 10 - 2 * b} height={z.h * 10 - 2 * b} rx="3" fill="url(#fm-pad)" stroke="#E2E8E4" strokeWidth=".8" />
              </svg>
            ) : (
              <Img src={z.piece!} alt="" show={SHOW.piece} />
            )}
            <span className="dressing-label">{`${z.w}\u202f×\u202f${z.h}`}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className={`rp${catalog ? " rp--catalog" : ""}${kind === "pad" && catalog ? " rp--flip" : ""}`} data-product={product}>
      {catalog ? <div className="rp-stage">{chart}{photo}</div> : chart}
      <div className="rp-info">
        {catalog ? (
          <>
            <p className="line-tag">{text.line}</p>
            <h3 id={`${product}-title`}>{text.name}</h3>
            <p>{text.desc}</p>
            <table className="spec spec--size"><tbody>
              <tr><th scope="row">{text.size}</th><td data-bind="size">{sel.size}</td></tr>
              <tr><th scope="row">{text.box}</th><td data-bind="boxn">{sel.boxn}</td></tr>
              <tr><th scope="row">{text.carton}</th><td data-bind="cartonn">{sel.cartonn}</td></tr>
            </tbody></table>
            {children}
            <Link className="btn btn--line" href={add}>{text.add}</Link>
          </>
        ) : (
          <>
            {photo}
            <p className="rp-size"><span data-bind="size">{sel.size}</span></p>
            <p className="rp-pack"><span data-bind="pack">{sel.pack}</span><br /><span data-bind="carton">{sel.carton}</span></p>
            <div className="actions">
              <Link className="btn btn--primary" href={add}>{text.add}</Link>
              <Link className="btn btn--ghost" href={text.detailsHref}>{text.details}</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
