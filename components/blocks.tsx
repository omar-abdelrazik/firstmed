import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./Icon";
import { Img, SHOW } from "./Img";
import { ACTIVITIES, BUYERS, ORDER_GROUPS, PRODUCTS, STEPS, type L, type OrderGroup, type Product, type Way } from "@/lib/data";
import { fmt, i18n, type Lang } from "@/lib/i18n";
import { asks, SERVICES } from "@/lib/nav";

/** The top of an inner page: the way back when it sits under another, its name, and one line. `plain` leaves out the green behind it. */
export const Head = ({ title, lead, back, plain, children }: { title: string; lead?: ReactNode; back?: [string, string]; plain?: boolean; children?: ReactNode }) => (
  <header className={plain ? "head" : "head head-green"}><div className="wrap">
    {back && <Link className="back" href={back[1]}><Icon name="next" size={18} />{back[0]}</Link>}
    <h1>{title}</h1>
    {lead && <p className="lead">{lead}</p>}
    {children}
  </div></header>
);

/** A part of a page with its name, and a link beside it when there is more to see. `only` keeps it to phones or to laptops. */
export const Part = ({ id, title, more, only, children }: { id?: string; title: string; more?: [string, string]; only?: "phone" | "wide"; children: ReactNode }) => (
  <section className={only ? `sec wrap only-${only}` : "sec wrap"} id={id} aria-label={title}>
    <div className="sec-head"><h2>{title}</h2>{more && <Link className="more" href={more[1]}>{more[0]}<Icon name="next" size={16} /></Link>}</div>
    {children}
  </section>
);

/** Links as quiet rows: a name and the way in. A laptop has room for a line under the name. */
export const Rows = ({ items }: { items: { name: string; sub?: string; href: string }[] }) => (
  <ul className="rows">{items.map((x) => <li key={x.href}><Link className="row" href={x.href}><span className="row-text"><span className="row-name">{x.name}</span>{x.sub && <span className="row-sub only-wide">{x.sub}</span>}</span><Icon name="next" size={18} /></Link></li>)}</ul>
);

/** Things to know, each a name and a sentence. */
export const Points = ({ items }: { items: { id?: string; name: string; text: ReactNode; more?: [string, string] }[] }) => (
  <div className="card points">{items.map((x) => <div key={x.name} id={x.id}><h3>{x.name}</h3><div><p>{x.text}</p>{x.more && <Link className="more" href={x.more[1]}>{x.more[0]}<Icon name="next" size={16} /></Link>}</div></div>)}</div>
);

/** The products as tiles. The eye patch is two: one for adults, one for children. */
export function Tiles({ lang, not, most }: { lang: Lang; not?: string; most?: number }) {
  const { tt, link } = i18n(lang);
  const all = PRODUCTS.filter((p) => p.id !== not).flatMap((p) => (p.variants ? p.variants.map((v) => ({ p, key: v.key, img: v.cut, sub: tt(v.label), href: link(`products/${p.id}`) + (v.key === "child" ? "?for=child" : "") })) : [{ p, key: p.id, img: p.cut, sub: tt(p.badge ?? p.short), href: link(`products/${p.id}`) }]));
  return (
    <ul className={most === 4 ? "tiles four" : "tiles"}>
      {all.slice(0, most).map(({ p, key, img, sub, href }, i) => (
        <li key={key} id={key === p.id || key === "adult" ? p.id : undefined}><Link className="tile" href={href}>
          <span className="tile-photo"><Img src={img} alt="" show={SHOW.card} eager={i < 2} /></span>
          <span className="tile-text"><span className="tile-name">{tt(p.name)}</span><span className="tile-sub">{sub}</span></span>
        </Link></li>
      ))}
    </ul>
  );
}

/** What a box and a carton hold, item by item: the numbers a buyer plans an order with. Each product stands under its own name, on its own shade, with a dot in the colour of its box. On a phone the whole range folds, one line for each product. */
export function PackTable({ lang, only }: { lang: Lang; only?: string }) {
  const { t, tt } = i18n(lang), list = ORDER_GROUPS.filter((g) => !only || g.product.id === only);
  const head = <thead><tr><th scope="col">{t("Size", "المقاس")}</th><th scope="col">{t("Pieces per box", "القطع في العلبة")}</th><th scope="col">{t("Boxes per carton", "العلب في الكرتونة")}</th><th scope="col" className="only-wide">{t("Pieces per carton", "القطع في الكرتونة")}</th></tr></thead>;
  const name = (p: Product) => <span className="pack-name"><i style={{ "--dot": p.dot } as CSSProperties} />{tt(p.name)}</span>;
  const rows = (g: OrderGroup) => g.rows.map((r) => <tr key={r.id}><th scope="row">{tt(r.label)}</th><td>{r.pcs ?? t("By the bolt", "بالثوب")}</td><td>{r.carton ?? t("On request", "حسب الطلب")}</td><td className="only-wide">{r.pcs && r.carton ? fmt(r.pcs * r.carton) : ""}</td></tr>);
  return (
    <>
      {!only && <div className="card folds only-phone">{list.map((g) => <details key={g.product.id}><summary>{name(g.product)}<Icon name="plus" size={18} /></summary><table className="packs">{head}<tbody>{rows(g)}</tbody></table></details>)}</div>}
      <div className={only ? "card table-card" : "card table-card only-wide"}><table className="packs">{head}{list.map((g) => <tbody key={g.product.id}>{!only && <tr className="group" style={{ "--bg": g.product.bg } as CSSProperties}><th scope="rowgroup" colSpan={4}>{name(g.product)}</th></tr>}{rows(g)}</tbody>)}</table></div>
    </>
  );
}

/** What we do: rows on a phone, four quiet tiles on a laptop. */
export const ServiceTiles = ({ lang }: { lang: Lang }) => {
  const { tt, link } = i18n(lang);
  return (
    <ul className="rows quads">{SERVICES.map((x) => { const a = ACTIVITIES.find((y) => y.page === x.path); return (
      <li key={x.path}><Link className="row quad" href={link(x.path)}><span className="row-icon"><Icon name={x.icon} size={24} /></span><span className="row-text"><span className="row-name">{tt(x.name)}</span>{a && <span className="row-sub only-wide">{tt(a.short)}</span>}</span><Icon name="next" size={18} /></Link></li>
    ); })}</ul>
  );
};
/** The kinds of buyers we supply, a page each. The icons are for laptops. */
export const BuyerRows = ({ lang }: { lang: Lang }) => {
  const { tt, link } = i18n(lang);
  return <ul className="rows buyers">{BUYERS.map((b) => <li key={b.id} id={b.id}><Link className="row" href={link(b.id)}><span className="row-icon"><Icon name={b.icon} size={22} /></span><span className="row-text"><span className="row-name">{tt(b.name)}</span><span className="row-sub only-wide">{tt(b.lead)}</span></span><Icon name="next" size={18} /></Link></li>)}</ul>;
};
/** The way from a first request to the delivery, for the buyer the page speaks to, and the button that starts it. */
export const Steps = ({ lang, of = "order", ask }: { lang: Lang; of?: Way; ask?: L }) => {
  const { t, tt, link } = i18n(lang);
  return (
    <>
      <Part id="steps" title={of === "hospital" ? t("How supply works", "خطوات التوريد") : t("How to order", "خطوات الطلب")}>
        <ol className="card pad steps">{STEPS[of].map(([name, text]) => <li key={name[0]}><strong>{tt(name)}</strong><p>{tt(text)}</p></li>)}</ol>
      </Part>
      {ask && <div className="wrap end-act"><Link className="btn main big" href={link(asks(ask))}>{tt(ask)}</Link></div>}
    </>
  );
};
