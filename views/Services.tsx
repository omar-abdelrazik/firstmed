import { BuyerRows, Head, Part, ServiceTiles } from "@/components/blocks";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Our services | 3MA Medical Supplies Group", "خدماتنا | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA Medical Supplies Group manufactures, supplies, imports and exports medical supplies, for hospitals, clinics, pharmacies, tenders, traders and private-label brands.", "مجموعة 3MA للمستلزمات الطبية تصنّع وتورّد وتستورد وتصدّر المستلزمات الطبية، للمستشفيات والعيادات والصيدليات والمناقصات والتجار والعلامات التجارية الخاصة."),
  };
};

export default function Services({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      <Head title={t("Our services", "خدماتنا")} lead={t("Supply, manufacturing, import and export, under one management.", "توريد وتصنيع واستيراد وتصدير، تحت إدارة واحدة.")} />
      <div className="wrap"><ServiceTiles lang={lang} /></div>
      <Part title={t("Who we supply", "لمن نورّد")}><BuyerRows lang={lang} /></Part>
    </>
  );
}
