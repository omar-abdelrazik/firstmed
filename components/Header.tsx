"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { LangLink } from "./LangLink";
import { href, i18n, pagePath, type Lang } from "@/lib/i18n";
import { navOf } from "@/lib/pages";

export interface NavActivity { id: string; page: string; name: string }

export function Header({ lang, brand, acts, wa }: { lang: Lang; brand: string; acts: NavActivity[]; wa: string }) {
  const { t, link } = i18n(lang);
  const current = navOf(pagePath(usePathname()).path);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  /* The saved theme is applied by the inline script in <head>, before the first paint. A page drawn in the
     browser (the 404 page) never runs that script, so apply it here too. */
  useEffect(() => {
    let saved = "light";
    try { saved = localStorage.getItem("fm-theme") || "light"; } catch {}
    document.documentElement.setAttribute("data-theme", saved);
    setDark(saved === "dark");
  }, []);
  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("fm-theme", next); } catch {}
    setDark(!dark);
  };

  useEffect(() => { document.body.classList.toggle("menu-open", open); }, [open]);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const quote = link("services/supply#request");
  const cur = (id: string) => (current === id ? ("page" as const) : undefined);

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <Link className="brand" href={href("", lang)} aria-label={t("3MA Medical Supplies Group, home page", "مجموعة 3MA للمستلزمات الطبية، الصفحة الرئيسية")}>
          <img className="logo logo--light" src="/assets/img/brand/3ma-logo.svg" width={495} height={100} alt={brand} />
          <img className="logo logo--dark" src="/assets/img/brand/3ma-logo-dark.svg" width={495} height={100} alt="" aria-hidden="true" />
          <img className="logo-mark" src="/assets/img/brand/3ma-mark.svg" width={146} height={100} alt="" aria-hidden="true" />
        </Link>

        {/* a link chosen from the open menu closes it, also when it only scrolls this page */}
        <nav className={open ? "primary open" : "primary"} id="site-nav" aria-label={t("Main", "القائمة الرئيسية")}
             onClick={(e) => { if ((e.target as Element).closest("a")) setOpen(false); }}>
          <ul className="nav-list">
            {acts.map((a) => (
              <li key={a.id}><Link className="nav-link nav-link--act" href={link(a.page)} aria-current={cur(a.id)}>{a.name}</Link></li>
            ))}
            <li className="nav-gap"><Link className="nav-link" href={link("products")} aria-current={cur("products")}>{t("Products", "المنتجات")}</Link></li>
            <li><Link className="nav-link" href={link("#clients")}>{t("Clients", "عملاؤنا")}</Link></li>
            <li><Link className="nav-link" href={link("about")} aria-current={cur("about")}>{t("About", "من نحن")}</Link></li>
            <li className="nav-more"><Link className="nav-link" href={link("faq")} aria-current={cur("faq")}>{t("FAQ", "الأسئلة الشائعة")}</Link></li>
            <li className="nav-more"><Link className="nav-link" href={link("contact")} aria-current={cur("contact")}>{t("Contact", "تواصل معنا")}</Link></li>
          </ul>
          <div className="mobile-cta actions">
            <Link className="btn btn--primary" href={quote}>{t("Request a quote", "اطلب توريدة")}</Link>
            <a className="btn btn--line" href={`https://wa.me/${wa}`} target="_blank" rel="noopener"><Icon name="whatsapp" /> {t("WhatsApp", "واتساب")}</a>
          </div>
        </nav>

        <div className="header-tools">
          <LangLink lang={lang} className="lang-link" label>
            <span className="lang-full">{lang === "ar" ? "English" : "العربية"}</span>
            <span className="lang-short" aria-hidden="true">{lang === "ar" ? "EN" : "عربي"}</span>
          </LangLink>
          <button className="icon-btn theme-btn" type="button" aria-pressed={dark} aria-label={t("Dark mode", "الوضع الداكن")} onClick={toggleTheme}>
            <Icon name="sun" /><Icon name="moon" />
          </button>
          <Link className="btn btn--primary btn--sm header-cta" href={quote}>{t("Request a quote", "اطلب توريدة")}</Link>
          <button ref={menuBtn} className="icon-btn menu-btn" type="button" aria-expanded={open} aria-controls="site-nav"
                  aria-label={t("Menu", "القائمة")} onClick={() => setOpen(!open)}>
            <Icon name="menu" /><Icon name="close" />
          </button>
        </div>
      </div>
    </header>
  );
}
