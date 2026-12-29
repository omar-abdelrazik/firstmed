import { Head } from "@/components/blocks";
import { ImportForm } from "@/components/ImportForm";
import { i18n, type Lang } from "@/lib/i18n";
import { governorates, managers } from "@/lib/items";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Import | 3MA Medical Supplies Group", "الاستيراد | مجموعة 3MA للمستلزمات الطبية"),
    description: t("We import medical supplies outside our own production range for hospitals, distributors and public buyers in Egypt. Send the item, its specification and the quantity, and receive a written offer.", "نستورد مستلزمات طبية من خارج نطاق إنتاجنا للمستشفيات والموزعين وجهات الشراء الحكومية في مصر. أرسل الصنف ومواصفته وكميته، ويصلك عرض مكتوب."),
  };
};

export default function Import({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      <div id="request">
        <Head title={t("Import", "الاستيراد")} lead={t("Medical supplies we do not make, imported to your specification.", "مستلزمات طبية لا نصنعها، نستوردها حسب مواصفتك.")} />
        <div className="wrap beside">
          <ImportForm lang={lang} places={governorates(lang)} people={managers(lang)} />
          <section className="card pad steps" aria-label={t("After you send it", "بعد الإرسال")}>
            <h2>{t("After you send it", "بعد الإرسال")}</h2>
            <ol>
              <li><strong>{t("We look for the item", "نبحث عن الصنف")}</strong><p>{t("With manufacturers whose documents we check, and the item’s own.", "لدى مصنّعين نراجع مستنداتهم ومستندات الصنف نفسه.")}</p></li>
              <li><strong>{t("You receive a written offer", "يصلك عرض مكتوب")}</strong><p>{t("Price, lead time and the documents available, before anything is ordered.", "السعر وموعد التوريد والمستندات المتاحة، قبل أي طلب شراء.")}</p></li>
              <li><strong>{t("We import and deliver", "نستورد ونسلّم")}</strong><p>{t("Once you approve, with the rest of your order.", "بعد موافقتك، ومع باقي طلبك.")}</p></li>
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}
