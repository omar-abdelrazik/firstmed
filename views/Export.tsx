import { Head, PackTable, Part, Points, Steps } from "@/components/blocks";
import { OrderForm } from "@/components/OrderForm";
import { ExportLines } from "@/components/People";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Export | 3MA Medical Supplies Group", "التصدير | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA exports Right Pro wound care and eye care products and non-woven swabs and fabric, made in Egypt, to hospitals, medical centres and distributors abroad. Export department lines in Egypt, Saudi Arabia and the United Kingdom, packing data for every carton, and an enquiry form.", "تصدّر 3MA منتجات رايت برو للعناية بالجروح والعين، وسواب وثوب النون ووفن، صنع في مصر، إلى المستشفيات والمراكز الطبية والموزعين في الخارج. أرقام قسم التصدير في مصر والسعودية والمملكة المتحدة، وبيانات التعبئة لكل كرتونة، ونموذج استفسار."),
  };
};

export default function Export({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      <div id="enquiry">
        <Head title={t("Export", "التصدير")} lead={t("Made in Egypt, for hospitals and distributors abroad. Choose the items, and the export department answers with a quotation.", "صنع في مصر، للمستشفيات والموزعين في الخارج. اختر الأصناف، ويرد عليك قسم التصدير بعرض السعر.")} />
        <div className="wrap"><OrderForm lang={lang} mode="export" /></div>
      </div>
      <Part id="contacts" title={t("Export department", "قسم التصدير")}><ExportLines lang={lang} /></Part>
      <Part id="offer" title={t("For importers", "للمستورد")}>
        <Points items={[
          { name: t("Labels", "بيانات العبوة"), text: t("Every box is labelled in Arabic and English: name, size and pieces.", "كل علبة عليها الاسم والمقاس وعدد القطع، بالعربية والإنجليزية.") },
          { name: t("Documents", "المستندات"), text: t("The factory is licensed by the Egyptian Drug Authority, holds an ISO 13485 certificate, and is in the exporters’ register. Copies of the licences and certificates needed for export are available on request.", "المصنع مرخص من هيئة الدواء المصرية، وحاصل على شهادة ISO 13485، ومقيّد في سجل المصدرين. ونسخ التراخيص والشهادات اللازمة للتصدير متاحة عند الطلب.") },
        ]} />
      </Part>
      <Steps lang={lang} of="export" />
      <Part id="range" title={t("Packing data", "بيانات التعبئة")}><PackTable lang={lang} /></Part>
    </>
  );
}
