import { Head, Rows } from "@/components/blocks";
import { Icon } from "@/components/Icon";
import { ExportLines, Regions } from "@/components/People";
import { CONTACT } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Contact | 3MA Medical Supplies Group", "تواصل معنا | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Contact 3MA Medical Supplies Group: supply orders, import requests, export enquiries, sales in each region of Egypt, and the export department.", "تواصل مع مجموعة 3MA للمستلزمات الطبية: طلبات التوريد والاستيراد، واستفسارات التصدير، وأرقام المبيعات في مناطق مصر، وقسم التصدير."),
  };
};

export default function Contact({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  return (
    <>
      <Head title={t("Contact us", "تواصل معنا")} lead={<><Icon name="pin" size={18} /> {tt(CONTACT.address)}</>} />
      <section className="wrap" aria-label={t("Sales in Egypt", "المبيعات في مصر")}><h2 className="over">{t("Sales in Egypt", "المبيعات في مصر")}</h2><Regions lang={lang} /></section>
      <div className="wrap pair">
        <section className="sec" id="export" aria-label={t("Export department", "قسم التصدير")}><div className="sec-head"><h2>{t("Export department", "قسم التصدير")}</h2></div><ExportLines lang={lang} /></section>
        <section className="sec" aria-label={t("Forms", "نماذج الطلب")}><div className="sec-head"><h2>{t("Forms", "نماذج الطلب")}</h2></div>
          <Rows items={[
            { name: t("Supply order", "طلب توريد"), sub: t("Our products, anywhere in Egypt.", "منتجاتنا، في أي محافظة."), href: link("services/supply") },
            { name: t("Import request", "طلب استيراد"), sub: t("An item we do not make.", "صنف خارج منتجاتنا."), href: link("services/import") },
            { name: t("Export enquiry", "استفسار تصدير"), sub: t("Orders outside Egypt.", "الطلبات خارج مصر."), href: link("services/export") },
          ]} /></section>
      </div>
    </>
  );
}
