import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Img, SHOW } from "@/components/Img";
import { ImportForm } from "@/components/ImportForm";
import { PageHead, Panel, Steps } from "@/components/PageHead";
import { CONTACT } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Import | 3MA Medical Supplies Group", "الاستيراد | مجموعة 3MA للمستلزمات الطبية"),
    description: t("We import medical supplies outside our own production range for hospitals, distributors and public buyers in Egypt. Send the item, its specification and the quantity, and receive a written offer.", "نستورد مستلزمات طبية من خارج نطاق إنتاجنا للمستشفيات والموزعين وجهات الشراء الحكومية في مصر. أرسل الصنف ومواصفته وكميته، ويصلك عرض مكتوب."),
  };
};

export default function Import({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <PageHead kind="plain" title={t("Import", "الاستيراد")}
        lead={t("We import medical supplies outside our own production range, so our customers can get what they need from one partner.", "نستورد مستلزمات طبية من خارج نطاق إنتاجنا، ليحصل عملاؤنا على احتياجاتهم من جهة واحدة.")}
        crumbs={[[t("Home", "الرئيسية"), link("")], [t("Import", "الاستيراد"), null]]} />

      <section className="sec" aria-labelledby="what-title">
        <div className="wrap split">
          <div className="split-copy">
            <h2 id="what-title">{t("What we import", "ما نستورده")}</h2>
            <p>{t("Medical supplies that we do not make in our factory, requested by hospitals, distributors and public buyers. We agree each item with you by specification and quantity, look for it with manufacturers whose documents we check, and come back with the price and the lead time before anything is ordered.", "مستلزمات طبية لا نصنعها في مصنعنا، يطلبها عملاؤنا من المستشفيات والموزعين وجهات الشراء الحكومية. نتفق معك على كل صنف بمواصفته وكميته، ونبحث عنه لدى مصنّعين نراجع مستنداتهم، ثم نعرض عليك السعر وموعد التوريد قبل أي طلب شراء.")}</p>
            <ul className="checklist">
              <li><Icon name="check" /><span>{t("A written specification for every item, agreed before we buy", "مواصفة مكتوبة لكل صنف، نتفق عليها قبل الشراء")}</span></li>
              <li><Icon name="check" /><span>{t("The manufacturer’s and the item’s documents, checked", "مراجعة مستندات المصنّع ومستندات الصنف")}</span></li>
              <li><Icon name="check" /><span>{t("A written offer: price, lead time and the documents available", "عرض مكتوب بالسعر وموعد التوريد والمستندات المتاحة")}</span></li>
              <li><Icon name="check" /><span>{t("Delivered with the rest of your order, through your sales manager", "التسليم مع باقي طلبك، عبر مدير مبيعات منطقتك")}</span></li>
            </ul>
          </div>
          <div className="imp-stage imp-stage--photo">
            <Img src="img/photo/import-routes.webp" show={SHOW.half}
                 alt={t("Routes from several parts of the world converging on Egypt, over a satellite image of the Earth at night", "خطوط من مناطق مختلفة من العالم تتجمع في مصر، على صورة فضائية للأرض ليلًا")} />
          </div>
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="steps-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="steps-title">{t("How an import request works", "خطوات طلب الاستيراد")}</h2></div>
          <Steps items={[
            [t("Send the item", "أرسل الصنف"), t("Name, specification, quantity and the date you need it.", "الاسم والمواصفة والكمية، والموعد الذي تحتاجه فيه.")],
            [t("We source and check", "نبحث ونراجع"), t("We look for the item and check its documents and the manufacturer’s.", "نبحث عن الصنف ونراجع مستنداته ومستندات مصنّعه.")],
            [t("Receive a written offer", "استلم عرضًا مكتوبًا"), t("Price, lead time and the documents available for the item.", "السعر وموعد التوريد والمستندات المتاحة للصنف.")],
            [t("Confirm and receive", "أكّد واستلم"), t("Once you approve, we import the item and deliver it as agreed.", "بعد موافقتك نستورد الصنف ونسلّمه كما اتفقنا.")],
          ]} />
        </div>
      </section>

      <section className="sec" id="request" aria-labelledby="request-title">
        <div className="wrap order-wrap">
          <div className="sec-head">
            <h2 id="request-title">{t("Ask for an item", "اطلب صنفًا للاستيراد")}</h2>
            <p>{t("Describe the item as precisely as you can. The request opens in WhatsApp, written out.", "صف الصنف بأدق ما تستطيع. يفتح الطلب على واتساب مكتوبًا.")}</p>
          </div>
          <ImportForm lang={lang} wa={CONTACT.wa} />
        </div>
      </section>

      <Panel id="next-title" title={t("Next: medical devices", "القادم: الأجهزة الطبية")}
        text={t("We are widening what we import into other areas of healthcare, medical devices among them.", "نعمل على توسيع ما نستورده ليشمل مجالات طبية أخرى، منها الأجهزة الطبية.")}
        action={<Link className="btn btn--line" href={link("about#vision")}>{t("Our vision", "رؤيتنا")}</Link>} />
    </>
  );
}
