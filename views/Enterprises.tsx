import Link from "next/link";
import { Ordering, PageHead, RangeArt } from "@/components/PageHead";
import { Fams } from "@/components/Products";
import { RequestPanel, Row } from "@/components/Rows";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Hospitals, clinics and pharmacies | 3MA Medical Supplies Group", "المستشفيات والعيادات والصيدليات | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Supply contracts for private hospitals, boxes that suit clinics, and a price list for pharmacies through your area sales manager.", "عقود توريد للمستشفيات الخاصة، وعلب تناسب العيادات، وقائمة أسعار للصيدليات من مدير مبيعات منطقتك."),
  };
};

export default function Enterprises({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <PageHead kind="art" title={t("Hospitals, clinics and pharmacies", "المستشفيات والعيادات والصيدليات")} art={<RangeArt lang={lang} />}
        lead={t("Supply contracts for hospitals, boxes sized for clinics, and a pharmacy price list, in every governorate.", "عقود توريد للمستشفيات، وعلب بأحجام تناسب العيادات، وقائمة أسعار للصيدليات، في كل المحافظات.")}
        crumbs={[[t("Supply", "التوريدات"), link("services/supply")], [t("Hospitals, clinics and pharmacies", "المستشفيات والعيادات والصيدليات"), null]]} />

      <section className="sec">
        <div className="wrap rows">
          <Row id="hospitals" img="img/products/right-pro-10x35.webp" alt={t("Right Pro box, 10 × 35 cm", "علبة رايت برو، مقاس 10 × 35 سم")}
            title={t("Hospitals", "المستشفيات")}
            text={t("Adhesive dressings in five sizes for post-operative wounds and ward care, absorbent dressings in three sizes, the eye patch, and non-woven swabs and fabric. Share your monthly usage, and we quote a supply contract against it, with deliveries on an agreed schedule.", "غيار لاصق بخمسة مقاسات لجروح ما بعد العمليات والأقسام، وغيار عالي الامتصاص بثلاثة مقاسات، وغطاء العين، وسواب وثوب النون ووفن. شاركنا استهلاكك الشهري، ونقدّم لك عقد توريد على أساسه، بتسليم حسب جدول متفق عليه.")} />
          <Row id="clinics" img="img/products/right-pro-6x8.webp" alt={t("Right Pro box, 6 × 8 cm, 75 pieces", "علبة رايت برو، مقاس 6 × 8 سم، 75 قطعة")}
            title={t("Clinics and medical centres", "العيادات والمراكز الطبية")}
            text={t("Boxes of 20, or 75 for the 6 × 8 cm adhesive dressing, suit outpatient and primary care.", "علب 20 قطعة، أو 75 قطعة لمقاس 6 × 8 سم من الغيار اللاصق، تناسب العيادات الخارجية والرعاية الأولية.")} />
          <Row id="pharmacies" img="img/products/right-pro-10x12.webp" alt={t("Right Pro box, 10 × 12 cm", "علبة رايت برو، مقاس 10 × 12 سم")}
            title={t("Pharmacies", "الصيدليات")}
            text={t("Boxes labelled in Arabic and English, with the size on the front and production and expiry dates on every pouch. Your area sales manager sends the pharmacy price list.", "علب بياناتها بالعربية والإنجليزية، والمقاس على الواجهة، وتاريخ الإنتاج والانتهاء على كل عبوة. ويرسل لك مدير مبيعات منطقتك قائمة أسعار الصيدليات.")}
            action={<Link className="btn btn--line" href={link("services/supply#regions")}>{t("Sales managers by region", "مديرو المبيعات في المناطق")}</Link>} />
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="supply-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="supply-title">{t("What we supply", "ما نورّده")}</h2></div>
          <Fams lang={lang} ids={["right-pro", "pads", "eye-pad", "swab"]} />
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
