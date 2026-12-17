import Link from "next/link";
import { Ordering, PageHead, RangeArt } from "@/components/PageHead";
import { Fams } from "@/components/Products";
import { RequestPanel, Row } from "@/components/Rows";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Traders and distributors | 3MA Medical Supplies Group", "التجار والموزعون | مجموعة 3MA للمستلزمات الطبية"),
    description: t("A wholesale price list with discounts on quantity for traders and distributors in Egypt, an export department for importers abroad, and private label.", "قائمة أسعار الجملة مع خصومات على الكميات للتجار والموزعين في مصر، وقسم تصدير للمستوردين في الخارج، والتصنيع بعلامتك الخاصة."),
  };
};

export default function Partners({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <PageHead kind="art" title={t("Traders and distributors", "التجار والموزعون")} art={<RangeArt lang={lang} />}
        lead={t("Distribute our range in Egypt or abroad, or have it made under your brand.", "وزّع منتجاتنا في مصر أو خارجها، أو اطلب تصنيعها باسم علامتك التجارية.")}
        crumbs={[[t("Supply", "التوريدات"), link("services/supply")], [t("Traders and distributors", "التجار والموزعون"), null]]} />

      <section className="sec">
        <div className="wrap rows">
          <Row id="distributors" img="img/products/right-pro-10x18.webp" alt={t("Right Pro box, 10 × 18 cm", "علبة رايت برو، مقاس 10 × 18 سم")}
            title={t("Traders and distributors in Egypt", "التجار والموزعون في مصر")}
            text={t("The wholesale price list gives the price per box and the number of boxes in each carton, with discounts on quantity and for cash payment. Your area sales manager sends it and quotes your quantity.", "قائمة أسعار الجملة فيها سعر العلبة وعدد العلب في الكرتونة، مع خصومات على الكميات وخصم على الدفع النقدي. يرسلها لك مدير مبيعات منطقتك، ويقدّم لك عرض سعر لكميتك.")}
            action={<Link className="btn btn--line" href={link("services/supply#regions")}>{t("Sales managers by region", "مديرو المبيعات في المناطق")}</Link>} />
          <Row id="importers" img="img/products/right-pro-10x35.webp" alt={t("Right Pro box, 10 × 35 cm", "علبة رايت برو، مقاس 10 × 35 سم")}
            title={t("Importers abroad", "المستوردون في الخارج")}
            text={t("Our export department serves hospitals, medical centres and distributors outside Egypt, with lines in Egypt, Saudi Arabia and the United Kingdom, and full packing data for every carton.", "يخدم قسم التصدير المستشفيات والمراكز الطبية والموزعين خارج مصر، بأرقام في مصر والسعودية والمملكة المتحدة، وبيانات تعبئة كاملة لكل كرتونة.")}
            action={<Link className="btn btn--line" href={link("services/export")}>{t("Export", "التصدير")}</Link>} />
          <Row id="oem" img="img/products/right-pro-10x12.webp" alt={t("Right Pro box, 10 × 12 cm", "علبة رايت برو، مقاس 10 × 12 سم")}
            title={t("Private label", "التصنيع بعلامتك الخاصة")}
            text={t("Your brand on products made in our factory: pouch, box and pack count.", "علامتك التجارية على منتجات من مصنعنا: العبوة والعلبة وعدد القطع.")}
            action={<Link className="btn btn--line" href={link("services/oem")}>{t("How private label works", "طريقة التصنيع بعلامتك")}</Link>} />
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="supply-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="supply-title">{t("Our range", "منتجاتنا")}</h2></div>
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
