"use client";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Choose, Seg, Stepper, Units } from "./fields";
import { Icon } from "./Icon";
import { Img, SHOW } from "./Img";
import { isDrawn, SizeChart } from "./SizeChart";
import { basket, useBasket } from "@/lib/basket";
import { fmt, i18n, type Lang } from "@/lib/i18n";
import type { GroupView, ItemView } from "@/lib/items";
import { reader, startsAs, still } from "@/lib/send";

/** One button that adds the item; once it is in the order, its quantity takes the button's place. */
function AddItem({ lang, g, row }: { lang: Lang; g: GroupView; row: ItemView }) {
  const { t, link } = i18n(lang), x = useBasket().items[row.id], kind = useSyncExternalStore(still, reader, () => "");
  if (!x) return <button type="button" className="btn warm" onClick={() => basket.put(row.id, 1, startsAs(kind, row))}><Icon name="plus" size={18} />{t("Add to your order", "أضف إلى الطلب")}</button>;
  return (
    <div className="added">
      <span className="qty"><Stepper lang={lang} name={`${g.name} ${row.size}`} value={x.n} onChange={(n) => basket.put(row.id, n, x.u)} /><Units lang={lang} value={x.u} own={row.per ? undefined : row.unit} samples onChange={(u) => basket.put(row.id, u === "sample" ? 1 : x.n, u)} /></span>
      <Link className="btn warm" href={link("services/supply")}>{t("Review your order", "مراجعة الطلب")}</Link>
    </div>
  );
}

/** What a box and a carton of the item hold, in short facts. An item without cartons shows its size and its pack instead. */
function Holds({ lang, g, row }: { lang: Lang; g: GroupView; row: ItemView }) {
  const { t } = i18n(lang), pieces = (n: number) => t(`${fmt(n)} pieces`, `${fmt(n)} ${n > 2 && n < 11 ? "قطع" : "قطعة"}`);
  const facts: [string, string][] = row.pcs && row.per
    ? [[t("Box", "العلبة"), pieces(row.pcs)], [t("Carton", "الكرتونة"), t(`${row.per} boxes`, `${row.per} علبة`)], [t("Total", "الإجمالي"), pieces(row.pcs * row.per)]]
    : row.pcs ? [[t("Size", "المقاس"), row.size], [t("Pack", "العبوة"), pieces(row.pcs)]] : [[t("Width", "العرض"), t("1 m", "1 متر")], [t("Sold", "البيع"), t("By the bolt", "بالثوب")]];
  return <dl className="holds">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

export type About = Record<string, { uses: string[]; benefits: string[] }>;

/** A product under its own name: its sizes drawn to one scale, and under them the box, the pouch and the piece of the size that was touched. `top` is for the product's own page, where its uses follow in a card of their own. */
export function Show({ lang, groups, start, desc, about, top }: { lang: Lang; groups: GroupView[]; start: Record<string, string>; desc?: string; about?: About; top?: boolean }) {
  const { t } = i18n(lang), [id, setId] = useState(groups[0].id), [at, setAt] = useState(start);
  const g = groups.find((x) => x.id === id)!, row = g.rows.find((r) => r.id === at[id]) ?? g.rows[0], Name = top ? "h1" : "h2", more = about?.[id], pick = (k: string) => setAt({ ...at, [id]: k });
  /* a link can open the page on one size: ?for=child, ?for=10x25 */
  useEffect(() => { if (!top) return; const k = `${groups[0].id}:${new URLSearchParams(location.search).get("for")}`; if (groups[0].rows.some((r) => r.id === k)) setAt((a) => ({ ...a, [groups[0].id]: k })); }, [top, groups]);
  return (
    <section className={isDrawn(g.id) ? "show" : "show show-plain"} aria-label={g.name}>
      <header>
        <Name>{g.line ? `${g.line} ${g.name}` : g.name}</Name>
        {desc && <p className="show-desc">{desc}</p>}
        {groups.length > 1 && <Seg label={t("Dressing", "نوع الغيار")} value={id} onChange={setId} options={groups.map((x) => [x.id, x.id === "pads" ? t("Absorbent", "عالي الامتصاص") : t("Adhesive", "لاصق")] as const)} />}
      </header>
      {isDrawn(g.id) ? <SizeChart lang={lang} g={g} at={row.id} onPick={pick} /> : g.rows.length > 1 && <Choose label={t("For", "الفئة")} value={row.id} onChange={pick} options={g.rows.map((r) => [r.id, r.size] as const)} />}
      <div className="show-side">
        <div className="show-photo" style={{ "--bg": g.bg } as CSSProperties}>
          {g.rows.map((r) => <Img key={r.id} src={r.img} alt={r.id === row.id ? (g.rows.length > 1 ? `${g.name} ${r.size}` : g.name) : ""} show={SHOW.wide} className={g.whole ? "whole" : undefined} on={r.id === row.id} eager={top && r.id === row.id} />)}
        </div>
        <Holds lang={lang} g={g} row={row} />
        <AddItem lang={lang} g={g} row={row} />
        {more && <details className="show-more" key={id}>
          <summary>{t("Uses and benefits", "الاستخدامات والمميزات")}<Icon name="plus" size={16} /></summary>
          <div>{([[t("Uses", "الاستخدامات"), more.uses], [t("Benefits", "المميزات"), more.benefits]] as const).map(([name, all]) => <section key={name}><h3>{name}</h3><ul>{all.map((x) => <li key={x}>{x}</li>)}</ul></section>)}</div>
        </details>}
      </div>
    </section>
  );
}
