import Link from "next/link";
import { Coverage } from "@/components/Coverage";
import { Icon, type IconName } from "@/components/Icon";
import { OrderForm } from "@/components/OrderForm";
import { Ordering, PageHead, RangeArt, SubNav } from "@/components/PageHead";
import { Fams } from "@/components/Products";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Supply | 3MA Medical Supplies Group", "التوريدات | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Medical supplies for hospitals, clinics, pharmacies, distributors and public buyers in every governorate of Egypt. Build your request by item and quantity, and send it to the sales manager for your region.", "توريد المستلزمات الطبية للمستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية في كل محافظات مصر. حدّد الأصناف والكميات، وأرسل طلبك إلى مدير مبيعات منطقتك."),
  };
};

export default function Supply({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  const buyers: [IconName, string, string, string, string][] = [
    ["hospital", t("Private hospitals", "المستشفيات الخاصة"), t("Supply contracts based on your monthly usage, with deliveries on an agreed schedule.", "عقود توريد على أساس استهلاكك الشهري، وتسليم حسب جدول متفق عليه."), "services/enterprises#hospitals", t("Supply to hospitals", "التوريد للمستشفيات")],
    ["tender", t("Tenders and public hospitals", "المناقصات والمستشفيات الحكومية"), t("We bid with the items and documents the specification asks for, and supply government and military hospitals.", "نتقدم بالأصناف والمستندات التي تطلبها كراسة الشروط، ونورّد للمستشفيات الحكومية والعسكرية."), "services/government", t("Tenders and public buyers", "المناقصات والجهات الحكومية")],
    ["clinic", t("Clinics and medical centres", "العيادات والمراكز الطبية"), t("Boxes sized for daily use: 20 pieces for most sizes, and 75 for the 6 × 8 cm dressing.", "علب بأحجام تناسب الاستهلاك اليومي: 20 قطعة لأغلب المقاسات، و75 قطعة لغيار 6 × 8 سم."), "services/enterprises#clinics", t("Supply to clinics", "التوريد للعيادات")],
    ["pharmacy", t("Pharmacies", "الصيدليات"), t("A price list for pharmacies, sent by the sales manager for your region.", "قائمة أسعار للصيدليات يرسلها لك مدير مبيعات منطقتك."), "services/enterprises#pharmacies", t("Supply to pharmacies", "التوريد للصيدليات")],
    ["boxes", t("Traders and distributors", "التجار والموزعون"), t("The wholesale price list, with discounts on quantity and for cash payment.", "قائمة أسعار الجملة، مع خصومات على الكميات وخصم على الدفع النقدي."), "services/partners", t("Wholesale terms", "شروط الجملة")],
  ];
  return (
    <>
      <PageHead kind="art" title={t("Supply", "التوريدات")} art={<RangeArt lang={lang} />}
        lead={t("We supply hospitals, clinics, pharmacies, distributors and public buyers in every governorate of Egypt, from our own factory and from what we import.", "نورّد المستلزمات الطبية للمستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية في كل محافظات مصر، من إنتاج مصنعنا ومما نستورده.")}
        crumbs={[[t("Home", "الرئيسية"), link("")], [t("Supply", "التوريدات"), null]]} />

      <SubNav lang={lang} items={[
        ["who", t("Who we supply", "لمن نورّد")],
        ["request", t("Request a supply order", "اطلب توريدة")],
        ["regions", t("Sales managers", "مديرو المبيعات")],
        ["how", t("How supply works", "خطوات التوريد")],
        ["range", t("Products", "المنتجات")],
      ]} />

      <section className="sec" id="who" aria-labelledby="who-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="who-title">{t("Who we supply", "لمن نورّد")}</h2>
            <p>{t("Each buyer orders in its own way. These are the terms we work with for each.", "لكل جهة طريقتها في الشراء، وهذه طريقة عملنا مع كل منها.")}</p>
          </div>
          <ul className="buyers">
            {buyers.map(([icon, h, p, to, more]) => (
              <li key={icon} className="buyer">
                <span className="act-icon"><Icon name={icon} /></span>
                <h3>{h}</h3>
                <p>{p}</p>
                <Link href={link(to)}>{more}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--mist" id="request" aria-labelledby="request-title">
        <div className="wrap order-wrap">
          <div className="sec-head">
            <h2 id="request-title">{t("Request a supply order", "اطلب توريدة")}</h2>
            <p>{t("Choose the items and the quantities, then your region. Your request goes on WhatsApp to the sales manager for that region, who replies with the quotation and the supply terms.", "اختر الأصناف والكميات، ثم منطقتك. يصل طلبك على واتساب إلى مدير مبيعات المنطقة، ويرد عليك بعرض السعر وشروط التوريد.")}</p>
          </div>
          <OrderForm lang={lang} mode="supply" />
        </div>
      </section>

      <section className="sec sec--forest" id="regions" aria-labelledby="coverage-title">
        <Coverage lang={lang} />
      </section>

      <section className="sec" id="how" aria-labelledby="how-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="how-title">{t("How supply works", "خطوات التوريد")}</h2></div>
          <Ordering lang={lang} />
        </div>
      </section>

      <section className="sec sec--mist" id="range" aria-labelledby="range-title">
        <div className="wrap">
          <div className="sec-head sec-head--row">
            <div>
              <h2 id="range-title">{t("What we supply", "ما نورّده")}</h2>
              <p>{t("The full range, with sizes and pack counts on each product page. For anything outside it, ask our import team.", "منتجاتنا كاملة، ولكل منتج مقاساته وأعداد عبواته. ولأي صنف خارجها، اطلبه من خلال الاستيراد.")}</p>
            </div>
            <Link className="btn btn--line" href={link("services/import#request")}>{t("Ask for another item", "اطلب صنفًا آخر")}</Link>
          </div>
          <Fams lang={lang} />
        </div>
      </section>
    </>
  );
}
