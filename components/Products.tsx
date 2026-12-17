import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "./Icon";
import { Img, SHOW, whiteOn } from "./Img";
import { PRODUCTS, type L, type Product } from "@/lib/data";
import { addHref, fmt, i18n, type Lang } from "@/lib/i18n";
import { boxLine } from "@/lib/packing";

/** The product's tile colour, behind its photo. */
export const tint = (p: Product) => ({ "--bg": p.bg }) as CSSProperties;

/** Link that adds one item ("right-pro:10x18") to the supply request form. */
export const addLink = addHref;

/** What the product is for, and what it does well. Plain statements only. */
export function Facts({ lang, p }: { lang: Lang; p: Product }) {
  const { t, tt } = i18n(lang);
  const parts = ([["uses", t("Applications", "الاستخدامات")], ["benefits", t("Key benefits", "المزايا الرئيسية")]] as const)
    .filter(([key]) => p[key]?.length);
  if (!parts.length) return null;
  return (
    <div className="facts">
      {parts.map(([key, head]) => (
        <div key={key}>
          <h4>{head}</h4>
          <ul className="checklist checklist--sm">
            {p[key]!.map((item) => <li key={item[0]}><Icon name="check" /><span>{tt(item)}</span></li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function SpecTable({ lang, rows }: { lang: Lang; rows?: (readonly [L, L])[] }) {
  const { tt } = i18n(lang);
  if (!rows?.length) return null;
  return (
    <table className="spec"><tbody>
      {rows.map(([k, v]) => <tr key={k[0]}><th scope="row">{tt(k)}</th><td>{tt(v)}</td></tr>)}
    </tbody></table>
  );
}

type Heading = "h2" | "h3";

/** A product family as it appears in the catalogue: the photo, a badge, the name on the box, and one line. */
function FamCard({ lang, p, img, badge, note, Tag }: { lang: Lang; p: Product; img: string; badge?: L; note: string; Tag: Heading }) {
  const { tt, link } = i18n(lang);
  return (
    <Link className="fam" href={link(`products#${p.id}`)}>
      <span className="fam-photo" style={tint(p)}>
        <Img src={img} alt="" show={SHOW.card} className={whiteOn(p)} />
        {badge && <span className="fam-badge">{tt(badge)}</span>}
      </span>
      <span className="fam-body">
        {p.line && <span className="line-tag">{tt(p.line)}</span>}
        <Tag className="fam-name">{tt(p.name)}</Tag>
        <span className="fam-note">{note}</span>
      </span>
    </Link>
  );
}

/** Products sold in more than one size (the eye patch: adult and child) get one card per size. */
export function FamCards({ lang, p, heading = "h3" }: { lang: Lang; p: Product; heading?: Heading }) {
  const { t, tt } = i18n(lang);
  if (!p.variants) return <FamCard lang={lang} p={p} img={p.img} badge={p.badge} note={tt(p.short)} Tag={heading} />;
  return (
    <>
      {p.variants.map((v) => (
        <FamCard key={v.key} lang={lang} p={p} img={v.img} badge={v.label} Tag={heading}
                 note={t(`Box of ${v.pcs}, carton of ${v.carton} boxes`, `علبة ${v.pcs} قطعة، وكرتونة ${v.carton} علبة`)} />
      ))}
    </>
  );
}

/** The product cards, for every product or the ones a page names. */
export function Fams({ lang, ids }: { lang: Lang; ids?: string[] }) {
  return (
    <div className="fams">
      {PRODUCTS.filter((p) => !ids || ids.includes(p.id)).map((p) => <FamCards key={p.id} lang={lang} p={p} />)}
    </div>
  );
}

/** One card per variant (the eye patch: adult and child), like the size cards. */
export function VariantCards({ lang, p }: { lang: Lang; p: Product }) {
  const { t, tt } = i18n(lang);
  return (
    <ul className="szc szc--variants">
      {p.variants!.map((v) => (
        <li className="szc-card" key={v.key}>
          <span className="szc-photo" style={tint(p)}><Img src={v.img} alt={tt(p.name) + t(", ", "، ") + tt(v.label)} show={SHOW.wide} /></span>
          <span className="szc-body">
            <strong className="szc-size">{tt(v.label)}</strong>
            <span className="szc-box">{boxLine(i18n(lang), v.pcs)}</span>
            <span className="szc-carton">
              {t(`Carton: ${v.carton} boxes`, `الكرتونة: ${v.carton} علبة`)}
              <span className="szc-total">{t(`${fmt(v.carton * v.pcs)} pieces in total`, `بإجمالي ${fmt(v.carton * v.pcs)} قطعة`)}</span>
            </span>
            <Link className="szc-add" href={addLink(lang, `${p.id}:${v.key}`)}>{t("Add to request", "أضف إلى الطلب")}</Link>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Every size of one product at once, as on the catalogue pages: photo, size, box and carton. */
export function SizeCards({ lang, p }: { lang: Lang; p: Product }) {
  const { t, tt } = i18n(lang);
  const cm = t("cm", "سم");
  return (
    <ul className={p.id === "pads" ? "szc szc--wide" : "szc"}>
      {p.sizes!.map((z) => (
        <li className="szc-card" key={z.key}>
          <span className="szc-photo" style={tint(p)}><Img src={z.set} alt={`${tt(p.name)}${t(", ", "، ")}${z.w} × ${z.h} ${cm}`} show={SHOW.size} /></span>
          <span className="szc-body">
            <strong className="szc-size">{z.w} × {z.h} {cm}</strong>
            <span className="szc-box">{boxLine(i18n(lang), z.pcs)}</span>
            <span className="szc-carton">
              {t(`Carton: ${z.carton} boxes`, `الكرتونة: ${z.carton} علبة`)}
              <span className="szc-total">{t(`${fmt(z.carton * z.pcs)} pieces in total`, `بإجمالي ${fmt(z.carton * z.pcs)} قطعة`)}</span>
            </span>
            <Link className="szc-add" href={addLink(lang, `${p.id}:${z.key}`)}>{t("Add to request", "أضف إلى الطلب")}</Link>
          </span>
        </li>
      ))}
    </ul>
  );
}
