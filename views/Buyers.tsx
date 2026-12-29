import Link from "next/link";
import { BuyerRows, Part, Steps, Tiles } from "@/components/blocks";
import { Clients, Licences } from "@/components/People";
import { Still } from "@/components/Still";
import { i18n, type Lang } from "@/lib/i18n";
import { ORDER, QUOTE } from "@/lib/nav";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Supply | 3MA Medical Supplies Group", "التوريدات | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA supplies medical items to private and government hospitals, clinics, medical centres, pharmacies, traders and tenders, in every governorate of Egypt.", "تورّد 3MA المستلزمات الطبية للمستشفيات الخاصة والحكومية والعيادات والمراكز الطبية والصيدليات والتجار والمناقصات، في كل محافظات مصر."),
  };
};

/** Supply, introduced: the kinds of buyers, each with a page, then who already buys from us and how an order goes. */
export default function Buyers({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  return (
    <>
      <Still photo="img/hero/range.webp" alt={t("The Right Pro range in its boxes: adhesive dressings, absorbent dressings and the eye patch", "منتجات رايت برو في علبها: الغيار الطبي اللاصق والغيار عالي الامتصاص وغطاء العين")}>
        <h1>{t("We supply every governorate", "نورّد للقطاع الصحي في كل المحافظات")}</h1>
        <p>{t("Hospitals, clinics, pharmacies, tenders and traders.", "للمستشفيات والعيادات والصيدليات والمناقصات والتجار.")}</p>
        <div className="acts"><Link className="btn main big" href={link(ORDER)}>{tt(QUOTE)}</Link><Link className="btn" href={link("products")}>{t("Products", "المنتجات")}</Link></div>
      </Still>
      <Part title={t("Who we supply", "لمن نورّد")}><BuyerRows lang={lang} /></Part>
      <Clients lang={lang} />
      <Part title={t("What we supply", "ما نورّده")}><Tiles lang={lang} /></Part>
      <Steps lang={lang} ask={QUOTE} />
      <Licences lang={lang} />
    </>
  );
}
