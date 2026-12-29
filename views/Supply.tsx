import { Head } from "@/components/blocks";
import { OrderForm } from "@/components/OrderForm";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Request a quote or samples | 3MA Medical Supplies Group", "اطلب عرض سعر أو عينات | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Medical supplies for hospitals, clinics, pharmacies, distributors and public buyers in every governorate of Egypt. Choose the items and quantities, and the sales manager for your region answers with a quotation.", "توريد المستلزمات الطبية للمستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية في كل محافظات مصر. اختر الأصناف والكميات، ويرد عليك مدير مبيعات منطقتك بعرض السعر."),
  };
};

/** The order form comes first: people arrive here to order. */
export default function Supply({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      <div id="request">
        <Head plain title={t("Request a quote or samples", "اطلب عرض سعر أو عينات")} lead={t("Choose the items, and your region’s sales manager answers with a quotation.", "اختر الأصناف، ويرد عليك مدير مبيعات منطقتك بعرض السعر.")} />
        <div className="wrap"><OrderForm lang={lang} mode="supply" /></div>
      </div>
    </>
  );
}
