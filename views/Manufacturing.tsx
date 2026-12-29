import Link from "next/link";
import { Head, Part, Points, Tiles } from "@/components/blocks";
import { Img, SHOW } from "@/components/Img";
import { i18n, type Lang } from "@/lib/i18n";
import { ORDER, QUOTE } from "@/lib/nav";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Manufacturing | 3MA Medical Supplies Group", "التصنيع | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA’s factory makes and packs the Right Pro range: adhesive dressings in five sizes, absorbent dressings in three sizes and the adhesive eye patch for adults and children, plus non-woven swabs and fabric.", "يصنع مصنع 3MA منتجات رايت برو ويعبّئها: الغيار الطبي اللاصق بخمسة مقاسات، والغيار عالي الامتصاص بثلاثة مقاسات، وغطاء العين اللاصق للكبار وللأطفال، ومعها سواب وثوب النون ووفن."),
  };
};

export default function Manufacturing({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  return (
    <>
      <Head title={t("Manufacturing", "التصنيع")} lead={t("Our factory started production in 2022. It makes the Right Pro range and non-woven products, and packs them.", "بدأ مصنعنا الإنتاج عام 2022، ويصنع منتجات رايت برو والنون ووفن ويعبّئها.")} />
      <section className="wrap" id="packing" aria-label={t("Packing and labels", "التعبئة والبيانات")}>
        <div className="card media">
          <Img src="img/photo/range-sets.webp" show={SHOW.half} eager alt={t("Right Pro products, each with its box, its printed pouch and the piece itself", "منتجات رايت برو، كل صنف بعلبته وعبوته المطبوعة والقطعة نفسها")} />
          <div>
            <h2>{t("Every piece in its own pouch", "كل قطعة في عبوة مستقلة")}</h2>
            <dl className="facts">
              <div><dt>{t("The pouch", "العبوة")}</dt><dd>{t("Product name, production and expiry dates, “Made in Egypt”", "اسم المنتج، وتاريخ الإنتاج والانتهاء، و«صنع في مصر»")}</dd></div>
              <div><dt>{t("The box", "العلبة")}</dt><dd>{t("Name, size and pieces per box, in Arabic and English", "الاسم والمقاس وعدد القطع، بالعربية والإنجليزية")}</dd></div>
              <div><dt>{t("The carton", "الكرتونة")}</dt><dd>{t("The number of boxes inside", "عدد العلب بداخلها")}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <Part id="range" title={t("What the factory makes", "ما ينتجه المصنع")} more={[t("Sizes and packing", "المقاسات والتعبئة"), link("products#packing")]}><Tiles lang={lang} /></Part>
      <Part id="quality" title={t("Documents and visits", "المستندات والزيارات")}>
        <Points items={[
          { name: t("Licences and certificates", "التراخيص والشهادات"), text: t("The factory is licensed by the Egyptian Drug Authority, holds an ISO 13485 certificate, and is in the industrial register. Copies of the licences and certificates are available on request, for tenders and supplier files.", "المصنع مرخص من هيئة الدواء المصرية، وحاصل على شهادة ISO 13485، ومقيّد في السجل الصناعي. ونسخ التراخيص والشهادات متاحة عند الطلب لملفات المناقصات واعتماد الموردين.") },
          { name: t("Visit the factory", "زيارة المصنع"), text: t("Hospitals and distributors assessing us as a supplier are welcome. Your region’s sales manager arranges the date.", "نرحب بزيارة المستشفيات والموزعين الذين يقيّموننا كمورّد، ويرتب مدير مبيعات منطقتك الموعد."), more: [t("Contact us", "تواصل معنا"), link("contact")] },
          { id: "private-label", name: t("Private label", "التصنيع بعلامتك"), text: t("Your brand on the pouch and the box, with the pack count your market needs.", "علامتك التجارية على العبوة والعلبة، وبعدد القطع الذي يحتاجه سوقك."), more: [t("How it works", "طريقة العمل"), link("services/oem")] },
        ]} />
      </Part>
      <div className="wrap end-act"><Link className="btn warm" href={link(ORDER)}>{tt(QUOTE)}</Link></div>
    </>
  );
}
