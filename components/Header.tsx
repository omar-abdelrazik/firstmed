"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";
import { LangLink } from "./LangLink";
import { Sheet } from "./Sheet";
import { useBasket } from "@/lib/basket";
import { i18n, pagePath, type Lang } from "@/lib/i18n";
import { HOUSE, LABEL, MORE, ORDER, PRODUCTS_PAGE, QUOTE, SERVICES, WHO, type Place } from "@/lib/nav";
import { hasTabs } from "@/lib/pages";
import { arrived, read } from "@/lib/send";

/** How many items wait in the order, beside its name. */
function Count({ lang }: { lang: Lang }) {
  const n = Object.keys(useBasket().items).length;
  return n ? <span className="count"><span className="hidden">{lang === "ar" ? "، أصناف مختارة: " : ", items chosen: "}</span>{n}</span> : null;
}
const useHere = () => { const { path } = pagePath(usePathname()); return (to: string) => (path === to || (to && path.startsWith(to + "/")) ? ("page" as const) : undefined); };

/** What we do, and who we do it for, under one name. A mouse opens it by pointing, a finger or a keyboard by pressing. */
function ServicesMenu({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang), here = useHere(), path = usePathname(), id = useId(), [open, setOpen] = useState(false), box = useRef<HTMLDivElement>(null);
  const all = [...SERVICES, ...WHO, LABEL];
  useEffect(() => setOpen(false), [path]);
  const item = (p: Place) => <li key={p.path}><Link href={link(p.path)} aria-current={here(p.path)} onClick={() => setOpen(false)}><Icon name={p.icon} size={20} />{tt(p.name)}</Link></li>;
  return (
    <div className="drop" ref={box} data-open={open || undefined}
         onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(false); }}
         onKeyDown={(e) => { if (e.key === "Escape") { setOpen(false); box.current?.querySelector("button")?.focus(); } }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" aria-expanded={open} aria-controls={id} data-here={all.some((p) => here(p.path)) || undefined} onPointerDown={(e) => { if (e.pointerType === "mouse") e.preventDefault(); }} onClick={(e) => setOpen(e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType === "mouse" ? true : !open)}>{t("Our services", "خدماتنا")}<Icon name="down" size={16} /></button>
      <div className="drop-box" id={id} hidden={!open}>
        <section><h2>{t("Our services", "خدماتنا")}</h2><ul>{[...SERVICES, LABEL].map(item)}</ul></section>
        <section><h2>{t("Who we supply", "لمن نورّد")}</h2><ul>{WHO.map(item)}</ul></section>
      </div>
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const { path } = pagePath(usePathname());
  useEffect(() => { arrived(); read(path); }, [path]);
  const { t, tt, link } = i18n(lang), here = useHere(), one = (p: Place) => <Link key={p.path} href={link(p.path)} aria-current={here(p.path)}>{tt(p.name)}</Link>;
  return (
    <header className="top"><div className="wrap">
      <Link className="logo" href={link("")} aria-label={t("3MA Medical Supplies Group, home page", "مجموعة 3MA للمستلزمات الطبية، الصفحة الرئيسية")}>
        <img className="logo-full" src="/assets/img/brand/3ma-logo.svg" width={495} height={100} alt="" loading="lazy" /><img className="logo-mark" src="/assets/img/brand/3ma-mark.svg" width={146} height={100} alt="" />
      </Link>
      <nav aria-label={t("Main", "القائمة الرئيسية")}>{one(PRODUCTS_PAGE)}<ServicesMenu lang={lang} />{HOUSE.map(one)}</nav>
      <LangLink lang={lang} className="lang" label>{lang === "ar" ? "EN" : "عربي"}</LangLink>
      <Link className="btn main top-order" href={link(ORDER)}>{tt(QUOTE)}<Count lang={lang} /></Link>
    </div></header>
  );
}

/** The phone's bar: four places and everything else behind "More". Order pages have a bar of their own instead. */
export function Tabs({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang), here = useHere(), { path } = pagePath(usePathname()), [more, setMore] = useState(false);
  if (!hasTabs(path)) return null;
  const tab = (to: string, name: string, icon: IconName) => <Link href={link(to)} aria-current={to ? here(to) : path ? undefined : "page"}><Icon name={icon} size={22} /><span>{name}</span>{icon === "order" && <Count lang={lang} />}</Link>;
  return (
    <>
      <nav className="tabs" aria-label={t("Quick links", "روابط سريعة")}>
        {tab("", t("Home", "الرئيسية"), "home")}{tab("products", t("Products", "المنتجات"), "products")}{tab(ORDER, t("Order", "اطلب"), "order")}{tab("contact", t("Contact", "تواصل"), "contact")}
        <button type="button" aria-haspopup="dialog" aria-expanded={more} data-here={MORE.some((p) => here(p.path)) || undefined} onClick={() => setMore(true)}><Icon name="more" size={22} /><span>{t("More", "المزيد")}</span></button>
      </nav>
      {more && <Sheet lang={lang} title={t("More", "المزيد")} onClose={() => setMore(false)}>
        <div className="more-grid" onClick={(e) => { if ((e.target as Element).closest("a")) setMore(false); }}>{MORE.map((p) => <Link key={p.path} href={link(p.path)} aria-current={here(p.path)}><Icon name={p.icon} size={24} /><span>{tt(p.name)}</span></Link>)}</div>
      </Sheet>}
    </>
  );
}
