import Link from "next/link";
import type { ReactNode } from "react";
import { Header, Tabs } from "./Header";
import { Icon } from "./Icon";
import { LangLink } from "./LangLink";
import { ChartPaint } from "./SizeChart";
import { BRAND, CONTACT, PRODUCTS, REGIONS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { HOUSE, LABEL, SERVICES, WHO } from "@/lib/nav";

function Footer({ lang }: { lang: Lang }) {
  const { t, tt, link, ar } = i18n(lang);
  return (
    <footer className="foot"><div className="wrap">
      <div className="foot-brand">
        <img src="/assets/img/brand/3ma-logo-dark.svg" width={495} height={100} alt={tt(BRAND.name)} loading="lazy" />
        <p className="foot-about">{t("Egyptian medical supplies company, since 2021.", "شركة مصرية للمستلزمات الطبية، تأسست عام 2021.")}<br />{t("We manufacture, supply, import and export.", "نصنّع ونورّد ونستورد ونصدّر.")}</p>
        <p><Icon name="tender" size={18} />{tt(CONTACT.register)}</p>
        {CONTACT.email && <p><Icon name="mail" size={18} /><a className="ltr" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>}
      </div>
      <ul className="foot-regions" id="regions" aria-label={t("Sales by region", "المبيعات حسب المنطقة")}>{REGIONS.map((r) => <li key={r.id}><span>{tt(r.name)}</span><a className="ltr" href={`tel:${r.tel}`}>{ar ? r.local : r.intl}</a></li>)}</ul>
      <nav className="only-wide" aria-label={t("Products", "المنتجات")}><h2>{t("Products", "المنتجات")}</h2><ul>{PRODUCTS.map((p) => <li key={p.id}><Link href={link(`products/${p.id}`)}>{tt(p.name)}</Link></li>)}</ul></nav>
      {([[t("Our services", "خدماتنا"), [...SERVICES, LABEL]], [t("Who we supply", "لمن نورّد"), WHO], ["3MA", HOUSE]] as const).map(([name, all]) => (
        <nav className="only-wide" key={name} aria-label={name}><h2>{name}</h2><ul>{all.map((p) => <li key={p.path}><Link href={link(p.path)}>{tt(p.name)}</Link></li>)}</ul></nav>
      ))}
      <div className="foot-end">
        <span>© {tt(BRAND.name)}. {t("All rights reserved.", "جميع الحقوق محفوظة.")}</span>
        <Link href={link("privacy")}>{t("Privacy policy", "سياسة الخصوصية")}</Link><LangLink lang={lang}>{ar ? "English" : "العربية"}</LangLink>
      </div>
    </div></footer>
  );
}

/** What stands around every page. */
export function Frame({ lang, children }: { lang: Lang; children: ReactNode }) {
  const { t } = i18n(lang);
  return (
    <>
      <a className="skip" href="#main">{t("Skip to content", "انتقل إلى المحتوى")}</a>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <Tabs lang={lang} />
      <ChartPaint />
    </>
  );
}
