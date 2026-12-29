import Link from "next/link";
import { Head, Part, Points } from "@/components/blocks";
import { Img, SHOW } from "@/components/Img";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Private label | 3MA Medical Supplies Group", "التصنيع بعلامتك الخاصة | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Products made in our factory in Egypt under your brand: your pouch, your box and your pack count, with minimums, documents and dates agreed in writing.", "منتجات من مصنعنا في مصر باسم علامتك التجارية: عبوتك وعلبتك وعدد القطع الذي تريده، مع الاتفاق كتابةً على الحد الأدنى والمستندات والمواعيد."),
  };
};

export default function Oem({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <Head title={t("Private label", "التصنيع بعلامتك الخاصة")} back={[t("Manufacturing", "التصنيع"), link("manufacturing")]} lead={t("Products from our factory, in your pouch and your box.", "منتجات من مصنعنا، في عبوتك وعلبتك.")}><div className="acts"><Link className="btn main" href={link("contact")}>{t("Talk to us", "تواصل معنا")}</Link></div></Head>
      <div className="wrap"><div className="card media">
        <Img src="img/photo/cartons-group.webp" show={SHOW.half} eager alt={t("Right Pro boxes in three sizes", "علب رايت برو بثلاثة مقاسات")} />
        <div><h2>{t("What you choose", "ما تختاره")}</h2><ul className="plain">
          <li>{t("Your brand and artwork on the pouch", "علامتك وتصميمك على العبوة")}</li><li>{t("The box design, and the languages on it", "تصميم العلبة، واللغات المكتوبة عليها")}</li>
          <li>{t("The number of pieces in each box", "عدد القطع في العلبة")}</li><li>{t("The size, out of our range or as you ask", "المقاس، من منتجاتنا أو حسب طلبك")}</li>
        </ul></div>
      </div></div>
      <Part title={t("Agreed in writing before production", "نتفق عليه كتابةً قبل الإنتاج")}>
        <Points items={[
          { name: t("Quantity", "الكمية"), text: t("The minimum is set per product and packaging, and stated in the quotation.", "يُحدَّد الحد الأدنى لكل منتج وتغليف، ويُذكر في عرض السعر.") },
          { name: t("Artwork", "التصميم"), text: t("A print proof for your approval.", "بروفة طباعة تعتمدها قبل البدء.") },
          { name: t("Documents", "المستندات"), text: t("What we provide, and what your market will still require.", "ما نوفره منها، وما سيتطلبه سوقك بعد ذلك.") },
          { name: t("Dates", "المواعيد"), text: t("Production and delivery dates.", "موعد الإنتاج وموعد التسليم.") },
        ]} />
      </Part>
    </>
  );
}
