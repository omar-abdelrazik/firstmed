import { Head, PackTable, Part, Tiles } from "@/components/blocks";
import { OldAnchors } from "@/components/OldAnchors";
import { i18n, type Lang } from "@/lib/i18n";
import { ORDER, QUOTE } from "@/lib/nav";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Products | 3MA Medical Supplies Group", "المنتجات | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Right Pro adhesive dressings in five sizes, absorbent dressings in three sizes, adhesive eye patches for adults and children, and non-woven swabs and fabric, with the pieces in every box and the boxes in every carton.", "غيار رايت برو الطبي اللاصق بخمسة مقاسات، والغيار عالي الامتصاص بثلاثة مقاسات، وغطاء العين اللاصق للكبار وللأطفال، وسواب وثوب النون ووفن، مع عدد القطع في العلبة والعلب في الكرتونة."),
  };
};

export default function Products({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  return (
    <>
      <OldAnchors lang={lang} />
      <Head title={t("Products", "المنتجات")} lead={t("Wound care, eye care and non-woven products, made in our factory.", "منتجات العناية بالجروح والعين والنون ووفن، من إنتاج مصنعنا.")} />
      <div className="wrap"><Tiles lang={lang} /></div>
      <Part id="packing" title={t("Sizes and packing", "المقاسات والتعبئة")} more={[tt(QUOTE), link(ORDER)]}><PackTable lang={lang} /></Part>
    </>
  );
}
