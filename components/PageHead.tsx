import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Img, SHOW } from "./Img";
import { i18n, type Lang } from "@/lib/i18n";

/**
 * Page header. kind 'photo': a photo on the far side; 'art': an image on dark green; 'plain': mint, text only.
 * crumbs: [label, link] pairs; the last one, the page itself, has no link.
 */
export function PageHead({ kind, title, lead, photo, pos = "100% 50%", crumbs = [], art }: {
  kind: "photo" | "art" | "plain"; title: string; lead?: string; photo?: string; pos?: string;
  crumbs?: [string, string | null][]; art?: ReactNode;
}) {
  return (
    <section className={`phead phead--${kind}`}>
      <div className="phead-grid">
        {kind === "photo" && photo && (
          <div className="phead-media" style={{ "--pos": pos } as CSSProperties}><Img src={photo} alt="" show={SHOW.photo} eager /></div>
        )}
        {kind === "art" && <div className="phead-media">{art}</div>}
        <div className="phead-copy">
          {crumbs.length > 0 && (
            <ol className="crumbs">
              {crumbs.map(([label, to]) => <li key={label}>{to ? <Link href={to}>{label}</Link> : label}</li>)}
            </ol>
          )}
          <h1>{title}</h1>
          {lead && <p className="phead-lead">{lead}</p>}
        </div>
      </div>
    </section>
  );
}

/** The Right Pro range in its boxes, the image most page headers carry. */
export function RangeArt({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <Img src="img/hero/range.webp" show={SHOW.art} eager
         alt={t("The Right Pro range in its boxes: adhesive dressings, absorbent dressings and the eye patch", "منتجات رايت برو في علبها: الغيار الطبي اللاصق والغيار عالي الامتصاص وغطاء العين")} />
  );
}

/** In-page navigation for the long pages. items: [anchor, label] pairs. */
export function SubNav({ lang, items, label }: { lang: Lang; items: [string, string][]; label?: string }) {
  const { t } = i18n(lang);
  return (
    <nav className="subnav" aria-label={label ?? t("On this page", "في هذه الصفحة")}>
      <div className="wrap"><ul>{items.map(([a, text]) => <li key={a}><a href={`#${a}`}>{text}</a></li>)}</ul></div>
    </nav>
  );
}

/** A short sequence of steps. items: [title, text] pairs. */
export function Steps({ items, className = "flow" }: { items: [string, string][]; className?: string }) {
  return (
    <ol className={className} style={{ "--n": items.length } as CSSProperties}>
      {items.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}
    </ol>
  );
}

/** How a supply order runs, the same three steps on every page that sells. */
export function Ordering({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <Steps items={[
      [t("Contact your sales manager", "تواصل مع مدير مبيعات منطقتك"), t("Call or WhatsApp the number for your region, or send the request form.", "اتصال أو واتساب على رقم منطقتك، أو أرسل نموذج الطلب.")],
      [t("Send items and quantities", "حدّد الأصناف والكميات"), t("The product, the size, and the quantity in boxes or cartons.", "الصنف والمقاس، والكمية بالعلبة أو بالكرتونة.")],
      [t("Receive the quotation", "استلم عرض السعر"), t("Your sales manager sends the price and the supply terms in writing, and we deliver as agreed.", "يرسل لك مدير المبيعات السعر وشروط التوريد مكتوبة، ونسلّم طلبك كما اتفقنا.")],
    ]} />
  );
}

/** A closing panel: a heading, a line, and one button. */
export function Panel({ id, title, text, action, sid }: { id: string; title: string; text: string; action: ReactNode; sid?: string }) {
  return (
    <section className="sec sec--tight" id={sid} aria-labelledby={id}>
      <div className="wrap">
        <div className="panel">
          <div>
            <h2 id={id}>{title}</h2>
            <p>{text}</p>
          </div>
          {action}
        </div>
      </div>
    </section>
  );
}
