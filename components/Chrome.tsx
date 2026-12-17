import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Dock } from "./Dock";
import { Icon } from "./Icon";
import { LangLink } from "./LangLink";
import { OnlyWithCtaBand, Year } from "./ChromeClient";
import { ACTIVITIES, BRAND, CONTACT, PRODUCTS, SERVICES } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";

/** Patterns the size charts draw the adhesive dressings with. */
function SvgDefs() {
  return (
    <svg className="defs" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="fm-nonwoven" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#F7F9F7" />
          <circle cx="1" cy="1" r=".7" fill="#DCE4DF" />
          <circle cx="3" cy="3" r=".7" fill="#DCE4DF" />
        </pattern>
        <linearGradient id="fm-pad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EBF0EC" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CtaBand({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="wrap">
        <div>
          <h2 id="cta-title">{t("Tell us what you need", "حدّد احتياجك، ويصلك عرض السعر")}</h2>
          <p>{t("Choose the items and quantities, and your request goes straight to the sales manager for your region. For orders outside Egypt, write to the export department.", "اختر الأصناف والكميات، ويصل طلبك مباشرة إلى مدير مبيعات منطقتك. وللطلبات من خارج مصر، تواصل مع قسم التصدير.")}</p>
          <p className="cta-contacts">
            <Link href={link("contact#regions")}>{t("Area sales managers", "أرقام مديري المبيعات")}</Link>
            <Link href={link("services/export#contacts")}>{t("Export department", "قسم التصدير")}</Link>
          </p>
        </div>
        <div className="actions">
          <Link className="btn btn--primary" href={link("services/supply#request")}>{t("Request a quote", "اطلب توريدة")}</Link>
          <a className="btn btn--light" href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener"><Icon name="whatsapp" /> {t("WhatsApp", "واتساب")}</a>
        </div>
      </div>
    </section>
  );
}

function Footer({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/assets/img/brand/3ma-logo-dark.svg" width={495} height={100} alt={tt(BRAND.name)} loading="lazy" />
            <p>{t("An Egyptian medical supplies company: manufacturing, supply, import and export, for hospitals, clinics, pharmacies, distributors and public buyers.", "شركة مصرية للمستلزمات الطبية: تصنيع وتوريد واستيراد وتصدير، للمستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية.")}</p>
          </div>
          <div>
            <h2>{t("What we do", "أنشطة 3MA")}</h2>
            <ul>
              {ACTIVITIES.map((a) => <li key={a.id}><Link href={link(a.page)}>{tt(a.name)}</Link></li>)}
              <li><Link href={link("services/oem")}>{t("Private label", "التصنيع بعلامتك الخاصة")}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t("Who we supply", "لمن نورّد")}</h2>
            <ul>
              {SERVICES.map((g) => <li key={g.slug}><Link href={link(g.slug)}>{tt(g.title)}</Link></li>)}
              <li><Link href={link("services/supply#request")}>{t("Supply request form", "نموذج طلب التوريد")}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t("Products", "المنتجات")}</h2>
            <ul>
              {PRODUCTS.map((p) => <li key={p.id}><Link href={link(`products#${p.id}`)}>{tt(p.name)}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2>{t("3MA", "عن 3MA")}</h2>
            <ul>
              <li><Link href={link("about")}>{t("About us", "من نحن")}</Link></li>
              <li><Link href={link("#clients")}>{t("Our clients", "عملاؤنا")}</Link></li>
              <li><Link href={link("faq")}>{t("FAQ", "الأسئلة الشائعة")}</Link></li>
              <li><Link href={link("contact")}>{t("Contact", "تواصل معنا")}</Link></li>
              <li><Link href={link("contact#regions")}>{t("Area sales managers", "مديرو المبيعات في المناطق")}</Link></li>
              {CONTACT.email && <li><a href={`mailto:${CONTACT.email}`}><span className="ltr">{CONTACT.email}</span></a></li>}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© <Year initial={new Date().getFullYear()} /> {tt(BRAND.name)}</span>
          <LangLink lang={lang}>{lang === "ar" ? "English" : "العربية"}</LangLink>
        </div>
      </div>
    </footer>
  );
}

/** Everything around a page: header, the contact band, footer and the phone dock. */
export function Chrome({ lang, children }: { lang: Lang; children: ReactNode }) {
  const { t, tt } = i18n(lang);
  return (
    <>
      <SvgDefs />
      <a className="skip" href="#main">{t("Skip to content", "انتقل إلى المحتوى")}</a>
      <Header lang={lang} brand={tt(BRAND.name)} wa={CONTACT.wa} acts={ACTIVITIES.map((a) => ({ id: a.id, page: a.page, name: tt(a.name) }))} />
      <main id="main">{children}</main>
      <OnlyWithCtaBand><CtaBand lang={lang} /></OnlyWithCtaBand>
      <Footer lang={lang} />
      <Dock lang={lang} wa={CONTACT.wa} />
    </>
  );
}

/** Inline in <head>: the saved theme is applied before the first paint. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("fm-theme")||"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;
