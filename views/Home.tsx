import Link from "next/link";
import type { CSSProperties } from "react";
import { ActivityTabs } from "@/components/Activities";
import { Clients } from "@/components/Clients";
import { Coverage } from "@/components/Coverage";
import { Img, SHOW } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { Fams } from "@/components/Products";
import { Sizes } from "@/components/Sizes";
import { BRAND, PRODUCTS, SERVICES } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { organizationJsonLd, type PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("3MA Medical Supplies Group | Manufacturing, supply, import and export", "مجموعة 3MA للمستلزمات الطبية | تصنيع وتوريد واستيراد وتصدير"),
    description: t("An Egyptian medical supplies company that brings manufacturing, supply, import and export under one management, serving hospitals, clinics, pharmacies, distributors and public buyers in Egypt and abroad.", "شركة مصرية للمستلزمات الطبية تجمع التصنيع والتوريد والاستيراد والتصدير تحت إدارة واحدة، وتخدم المستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية في مصر وخارجها."),
  };
};

/** Product photos arranged on the "who we supply" tiles: [image, placement]. */
export type TileArt = [string, CSSProperties][];
const ARTS: TileArt[] = [
  [["img/products/right-pro-10x12.webp", { width: "72%", insetInlineStart: "-2%", bottom: "-5%" }], ["img/products/eye-pad-oval.webp", { width: "34%", insetInlineEnd: "2%", bottom: "12%" }]],
  [["img/products/right-pro-10x25.webp", { width: "94%", insetInlineStart: "-4%", bottom: "38%" }], ["img/products/pad-rectangular.webp", { width: "50%", insetInlineEnd: "2%", bottom: "2%" }]],
  [["img/products/right-pro-10x35.webp", { width: "100%", insetInlineStart: "-6%", bottom: "2%" }], ["img/products/right-pro-6x8.webp", { width: "36%", insetInlineEnd: "4%", bottom: "34%" }]],
];
export const TONES = ["mint", "green", "forest"];

export default function Home({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="hero-kicker">{tt(BRAND.name)}</p>
            <h1 id="hero-title">{t("Keeping healthcare supplied.", "نؤمّن احتياجات القطاع الصحي من المستلزمات الطبية.")}</h1>
            <p className="hero-lead">{t("We bring manufacturing, supply, import and export under one management, serving hospitals, clinics, pharmacies, distributors and public buyers in Egypt and abroad.", "نجمع التصنيع والتوريد والاستيراد والتصدير تحت إدارة واحدة، ونخدم المستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية في مصر وخارجها.")}</p>
            <div className="actions">
              <Link className="btn btn--primary" href={link("services/supply#request")}>{t("Request a quote", "اطلب توريدة")}</Link>
              <Link className="btn btn--ghost" href={link("products")}>{t("Browse products", "تصفّح المنتجات")}</Link>
            </div>
          </div>
          <div className="hero-art">
            <Img src="img/hero/range.webp" show={SHOW.hero} eager preload
                 alt={t("The Right Pro range in its boxes: adhesive dressings, absorbent dressings and the eye patch", "منتجات رايت برو في علبها: الغيار الطبي اللاصق والغيار عالي الامتصاص وغطاء العين")} />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="about-title">
        <div className="wrap intro">
          <div className="intro-copy">
            <h2 className="statement" id="about-title">{t("More than thirty years in medical supplies.", "خبرة تتجاوز ثلاثين عامًا في قطاع المستلزمات الطبية.")}</h2>
            <p>{t("3MA was founded in 2021 by partners with more than thirty years of experience in medical supplies, to bring that experience under one management. We make wound care, eye care and non-woven products in our own factory, import what completes our customers’ needs, supply hospitals, clinics, pharmacies and distributors in every governorate of Egypt, and export abroad.", "تأسست 3MA عام 2021 على يد شركاء تتجاوز خبرتهم في قطاع المستلزمات الطبية ثلاثين عامًا، لتجمع هذه الخبرة تحت إدارة واحدة. نصنع في مصنعنا منتجات العناية بالجروح والعين والنون ووفن، ونستورد ما يكمّل احتياجات عملائنا، ونورّد إلى المستشفيات والعيادات والصيدليات والتجار في كل محافظات مصر، ونصدّر إلى الخارج.")}</p>
            <p>{t("Our customers deal with one party that answers for the item, the quantity and the delivery date.", "يتعامل عملاؤنا مع جهة واحدة مسؤولة عن الصنف والكمية وموعد التسليم.")}</p>
            <Link className="btn btn--line" href={link("about")}>{t("About 3MA", "عن 3MA")}</Link>
          </div>
          <dl className="facts-list">
            <div><dt>2021</dt><dd>{t("3MA was founded", "تأسيس 3MA")}</dd></div>
            <div><dt>{t("30+ years", "+30 عامًا")}</dt><dd>{t("Our founding partners' experience in medical supplies", "خبرة الشركاء المؤسسين في قطاع المستلزمات الطبية")}</dd></div>
            <div><dt>{t("4 activities", "4 أنشطة")}</dt><dd>{t("Manufacturing, supply, import and export", "التصنيع والتوريد والاستيراد والتصدير")}</dd></div>
            <div><dt>{t("All of Egypt", "كل المحافظات")}</dt><dd>{t("Sales coverage nationwide, with a sales manager for each region", "تغطية مبيعات على مستوى الجمهورية، ومدير مبيعات لكل منطقة")}</dd></div>
          </dl>
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="acts-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="acts-title">{t("What we do", "أنشطة 3MA")}</h2>
            <p>{t("Four activities that work as one system. What we make and what we import feeds one supply network across Egypt, and our export department takes it to markets abroad.", "أربعة أنشطة تعمل كمنظومة واحدة. ما نصنعه وما نستورده يدخل شبكة توريد واحدة تغطي مصر، ويصل عبر قسم التصدير إلى الأسواق الخارجية.")}</p>
          </div>
          <ActivityTabs lang={lang} />
        </div>
      </section>

      <section className="sec" aria-labelledby="range-title">
        <div className="wrap">
          <div className="sec-head sec-head--row">
            <div>
              <h2 id="range-title">{t("Our products", "منتجاتنا")}</h2>
              <p>{t("Every item is listed with its sizes, pieces per box and boxes per carton, as in our catalogue.", "لكل صنف مقاساته، وعدد القطع في العلبة، وعدد العلب في الكرتونة، كما في كتالوج 3MA.")}</p>
            </div>
            <Link className="btn btn--line" href={link("products")}>{t("All products", "كل المنتجات")}</Link>
          </div>
          <Fams lang={lang} />
        </div>
      </section>

      <section className="sec sec--green" aria-labelledby="rp-home-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="rp-home-title">{t("Right Pro adhesive dressing in five sizes", "غيار رايت برو الطبي اللاصق بخمسة مقاسات")}</h2>
            <p>{t("Drawn to scale. Choose a size to see its box and pouch, and how many pieces come in a box and a carton.", "المقاسات مرسومة بنسبها الحقيقية. اختر مقاسًا لترى علبته وعبوته، وعدد القطع في العلبة والكرتونة.")}</p>
          </div>
          <Sizes lang={lang} p={PRODUCTS[0]} start="10x18" kind="rp" catalog={false} />
        </div>
      </section>

      <section className="sec sec--forest" aria-labelledby="coverage-title">
        <Coverage lang={lang} />
      </section>

      <section className="sec sec--mist sec--clients" id="clients" aria-labelledby="clients-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="clients-title">{t("Some of our clients", "من عملائنا")}</h2></div>
        </div>
        <Clients lang={lang} />
      </section>

      <section className="sec" aria-labelledby="who-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="who-title">{t("Who we supply", "لمن نورّد")}</h2>
            <p>{t("Each kind of buyer orders differently. We set up supply around how you buy.", "لكل جهة طريقتها في الشراء، ونرتب التوريد على أساسها.")}</p>
          </div>
          <div className="tiles">
            {SERVICES.map((g, i) => (
              <Link key={g.slug} className={`tile tile--${TONES[i]}`} href={link(g.slug)}>
                <div>
                  <h3>{tt(g.title)}</h3>
                  <p>{tt(g.lead)}</p>
                </div>
                <div className="tile-art" aria-hidden="true">
                  {ARTS[i].map(([src, style]) => <Img key={src} src={src} alt="" show={SHOW.tile} style={style} />)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="next-title">
        <div className="wrap split split--media-end">
          <div className="split-copy">
            <h2 className="statement" id="next-title">{t("Growing into wider areas of healthcare.", "نتوسع نحو مجالات طبية أوسع.")}</h2>
            <p>{t("3MA began with medical supplies, and today makes, supplies, imports and exports them. Our plan is to take the same way of working into other areas of healthcare, medical devices among them: clearly specified products, complete documents, and one person responsible for each order.", "بدأت 3MA بالمستلزمات الطبية، وتعمل اليوم في تصنيعها وتوريدها واستيرادها وتصديرها. وخطتنا أن ننقل طريقة العمل نفسها إلى مجالات طبية أخرى، منها الأجهزة الطبية: أصناف واضحة المواصفات، ومستندات كاملة، ومسؤول واحد عن كل طلب.")}</p>
            <Link className="btn btn--line" href={link("about#vision")}>{t("Our vision and mission", "رؤيتنا ورسالتنا")}</Link>
          </div>
          <div className="split-media">
            <Img src="img/photo/cartons-group.webp" alt={t("Right Pro boxes in three sizes", "علب رايت برو بثلاثة مقاسات")} show={SHOW.half} />
          </div>
        </div>
      </section>
    </>
  );
}
