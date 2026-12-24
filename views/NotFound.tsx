import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { i18n, type Lang } from "@/lib/i18n";

export const notFoundMeta = (lang: Lang): Metadata => ({
  title: i18n(lang).t("Page not found | 3MA Medical Supplies Group", "الصفحة غير موجودة | مجموعة 3MA للمستلزمات الطبية"),
  robots: { index: false },
});

/** An address that is not on the site: say so, and offer the way back. */
export default function NotFound({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <PageHead kind="plain" title={t("Page not found", "الصفحة غير موجودة")}
        lead={t("This address is not on our site. It may have changed, or the page was removed.", "هذا العنوان غير موجود على موقعنا. ربما تغيّر أو حُذفت الصفحة.")} />
      <section className="sec">
        <div className="wrap">
          <div className="actions">
            <Link className="btn btn--primary" href={link("")}>{t("Home page", "الصفحة الرئيسية")}</Link>
            <Link className="btn btn--line" href={link("products")}>{t("Products", "المنتجات")}</Link>
            <Link className="btn btn--line" href={link("contact")}>{t("Contact us", "تواصل معنا")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
