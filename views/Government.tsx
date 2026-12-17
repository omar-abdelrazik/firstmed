import { Ordering, PageHead, RangeArt } from "@/components/PageHead";
import { Fams } from "@/components/Products";
import { RequestPanel, Row } from "@/components/Rows";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Tenders and public buyers | 3MA Medical Supplies Group", "المناقصات والجهات الحكومية | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Tenders, government and military hospitals, and health programmes: items and documents prepared to each specification, from a company with its own factory in Egypt.", "المناقصات والمستشفيات الحكومية والعسكرية والبرامج الصحية: أصناف ومستندات وفق كراسة الشروط لكل جهة، من شركة لها مصنعها في مصر."),
  };
};

export default function Government({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <PageHead kind="art" title={t("Tenders and public buyers", "المناقصات والجهات الحكومية")} art={<RangeArt lang={lang} />}
        lead={t("We bid in tenders and supply government and military hospitals, with the items and documents each buyer requires.", "نتقدم للمناقصات ونورّد للمستشفيات الحكومية والعسكرية، بالأصناف والمستندات التي تطلبها كل جهة.")}
        crumbs={[[t("Supply", "التوريدات"), link("services/supply")], [t("Tenders and public buyers", "المناقصات والجهات الحكومية"), null]]} />

      <section className="sec">
        <div className="wrap rows">
          <Row id="tenders" img="img/products/right-pro-10x25.webp" alt={t("Right Pro box, 10 × 25 cm", "علبة رايت برو، مقاس 10 × 25 سم")}
            title={t("Tenders", "المناقصات")}
            text={t("Send us the tender or the specification. We confirm early which items we can supply, and prepare the documents the tender requires. Copies of our licences and certificates are part of the file.", "أرسل لنا كراسة الشروط أو المواصفات، ونؤكد مبكرًا البنود التي نستطيع توريدها، ونجهّز المستندات التي تطلبها المناقصة، ومنها نسخ التراخيص والشهادات.")} />
          <Row id="public-hospitals" img="img/products/eye-pad-oval.webp" alt={t("Right Pro eye patch", "غطاء عين لاصق من رايت برو")}
            title={t("Government and military hospitals", "المستشفيات الحكومية والعسكرية")}
            text={t("We supply public and military hospitals under each buyer’s own procurement terms, with the same products, sizes and packing as in our catalogue.", "نورّد للمستشفيات الحكومية والعسكرية وفق شروط الشراء لدى كل جهة، بالمنتجات والمقاسات وبيانات التعبئة نفسها الموجودة في كتالوج 3MA.")} />
          <Row id="programmes" img="img/products/pad-rectangular.webp" alt={t("Absorbent dressing", "غيار عالي الامتصاص")}
            title={t("Health and relief programmes", "البرامج الصحية والإغاثية")}
            text={t("For community health and relief programmes, we plan quantities and delivery dates with the programme team, and answer plainly on what is in stock and how soon it can be delivered.", "لبرامج الصحة المجتمعية والإغاثة، نخطط الكميات ومواعيد التسليم مع فريق البرنامج، ونجيب بوضوح عن المتوفر في المخزن وأقرب موعد للتسليم.")} />
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="supply-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="supply-title">{t("What we supply", "ما نورّده")}</h2></div>
          <Fams lang={lang} />
        </div>
      </section>

      <section className="sec" aria-labelledby="order-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="order-title">{t("How supply works", "خطوات التوريد")}</h2></div>
          <Ordering lang={lang} />
        </div>
      </section>

      <RequestPanel lang={lang} />
    </>
  );
}
