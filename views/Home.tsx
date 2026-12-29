import Link from "next/link";
import { BuyerRows, Part, Rows, ServiceTiles, Steps, Tiles } from "@/components/blocks";
import { Show, type About } from "@/components/Buy";
import { Hero, type Shown } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Clients, Licences } from "@/components/People";
import { BRAND, PRODUCTS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { itemGroups } from "@/lib/items";
import { ORDER, QUOTE } from "@/lib/nav";
import { organizationJsonLd, type PageMeta } from "@/lib/seo";
import { whole } from "@/lib/words";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("3MA Medical Supplies Group | Manufacturing, supply, import and export", "مجموعة 3MA للمستلزمات الطبية | تصنيع وتوريد واستيراد وتصدير"),
    description: t("An Egyptian medical supplies company that brings manufacturing, supply, import and export under one management, serving hospitals, clinics, pharmacies, distributors and public buyers in Egypt and abroad.", "شركة مصرية للمستلزمات الطبية تجمع التصنيع والتوريد والاستيراد والتصدير تحت إدارة واحدة، وتخدم المستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية في مصر وخارجها."),
  };
};

/** The products that pass in the hero: the whole range, then each one with its box, its pouch and the piece itself. */
function shown(lang: Lang): Shown[] {
  const { t, tt, link } = i18n(lang);
  const one = (id: string, alt: string): Shown => { const p = PRODUCTS.find((x) => x.id === id)!; return { img: p.cut, alt, name: p.line ? `${tt(p.line)} ${tt(p.name)}` : tt(p.name), href: link(`products/${id}`) }; };
  return [
    { img: "img/hero/range.webp", alt: t("The Right Pro range in its boxes: adhesive dressings, absorbent dressings and the eye patch", "منتجات رايت برو في علبها: الغيار الطبي اللاصق والغيار عالي الامتصاص وغطاء العين"), name: t("The Right Pro range", "منتجات رايت برو"), href: link("products") },
    one("right-pro", t("The adhesive dressing with its box and pouch", "الغيار الطبي اللاصق مع علبته وعبوته")),
    one("pads", t("The absorbent dressing with its box and pouch", "الغيار عالي الامتصاص مع علبته وعبوته")),
    one("eye-pad", t("The eye patch with its box and pouch", "غطاء العين مع علبته وعبوته")),
    one("swab", t("A non-woven swab and a stack of them", "سواب نون ووفن ورزمة منه")),
  ];
}

export default function Home({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang), sized = itemGroups(lang).slice(0, 2);
  const about: About = Object.fromEntries(sized.map((g) => { const p = PRODUCTS.find((x) => x.id === g.id)!; return [g.id, { uses: p.uses!.map((x) => whole(tt(x))), benefits: p.benefits!.map((x) => whole(tt(x))) }]; }));
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero lang={lang} items={shown(lang)}>
        <h1>{tt(BRAND.name)}</h1>
        <p>{t("We keep healthcare supplied: manufacturing, supply, import and export.", "نؤمّن احتياجات القطاع الصحي: تصنيع وتوريد واستيراد وتصدير.")}</p>
        <div className="acts"><Link className="btn warm" href={link(ORDER)}>{tt(QUOTE)}</Link><Link className="btn" href={link("products")}>{t("Products", "المنتجات")}</Link></div>
      </Hero>

      <Clients lang={lang} />

      <Part title={t("Products", "المنتجات")} more={[t("All products", "كل المنتجات"), link("products")]}><Tiles lang={lang} /></Part>

      <div className="sec wrap"><Show lang={lang} groups={sized} about={about} start={{ "right-pro": "right-pro:10x18", pads: "pads:10x20" }} /></div>

      {/* a laptop gathers what we do under "Our services"; a phone keeps two short lists */}
      <Part only="wide" title={t("Our services", "خدماتنا")}><ServiceTiles lang={lang} /></Part>
      <Part title={t("Who we supply", "لمن نورّد")}><BuyerRows lang={lang} /></Part>
      <Part only="phone" title={t("What else we do", "خدمات أخرى")}><Rows items={[
        { name: t("Import", "الاستيراد"), href: link("services/import") },
        { name: t("Export", "التصدير"), href: link("services/export") },
        { name: t("Private label", "التصنيع بعلامتك الخاصة"), href: link("services/oem") },
      ]} /></Part>
      <Steps lang={lang} ask={QUOTE} />
      <Licences lang={lang} />
    </>
  );
}
