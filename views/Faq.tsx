import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Head } from "@/components/blocks";
import { Icon } from "@/components/Icon";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("FAQ | 3MA Medical Supplies Group", "الأسئلة الشائعة | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Answers for buyers: who we are, how to place a supply order, prices, coverage, tenders, import, export, licences, minimum orders, private label, samples and factory visits.", "إجابات للمشترين: من نحن، وطريقة طلب التوريد، والأسعار، والتغطية، والمناقصات، والاستيراد، والتصدير، والتراخيص، والحد الأدنى للطلب، والتصنيع بعلامتك، والعينات، وزيارة المصنع."),
  };
};

/** An answer: plain text with at most one link, written [text before, [link text, page], text after]. */
type Answer = [string] | [string, [string, string], string?];

function faqs(lang: Lang): [string, Answer][] {
  const { t } = i18n(lang);
  return [
    [t("What is 3MA?", "ما هي 3MA؟"),
      [t("An Egyptian medical supplies company, founded in 2021 by partners with more than thirty years of experience in the sector. We manufacture, supply, import and export medical supplies, and our own factory makes the Right Pro range and non-woven swabs and fabric.", "شركة مصرية للمستلزمات الطبية، تأسست عام 2021 على يد شركاء تتجاوز خبرتهم في القطاع ثلاثين عامًا. نعمل في تصنيع المستلزمات الطبية وتوريدها واستيرادها وتصديرها، وينتج مصنعنا منتجات رايت برو، وسواب وثوب النون ووفن.")]],
    [t("Are you a manufacturer or a supplier?", "هل أنتم مصنع أم شركة توريد؟"),
      [t("Both. We make the Right Pro range and non-woven swabs and fabric in our own factory, supply our products and the items we import to hospitals, clinics, pharmacies and distributors, and export abroad.", "الاثنان. نصنع منتجات رايت برو وسواب وثوب النون ووفن في مصنعنا، ونورّد منتجاتنا وما نستورده للمستشفيات والعيادات والصيدليات والتجار، ونصدّر إلى الخارج.")]],
    [t("How do I request a quote?", "كيف أطلب عرض سعر؟"),
      [t("Use the ", "من "), [t("request form", "نموذج الطلب"), "services/supply"],
       t(": choose the items and quantities, and add your phone number and governorate. Your region’s sales manager calls you with the quotation. You can also call the manager directly.", ": اختر الأصناف والكميات، واكتب رقم هاتفك ومحافظتك، ويتواصل معك مدير مبيعات منطقتك بعرض السعر. ويمكنك أيضًا الاتصال به مباشرة.")]],
    [t("Can we try samples first?", "هل يمكن تجربة عينات أولًا؟"),
      [t("Yes. In the ", "نعم. في "), [t("request form", "نموذج الطلب"), "services/supply"],
       t(", choose “Sample” in place of a carton or a box, and write the quantities you need, so that the quotation comes with the samples.", " اختر «عينة» بدل الكرتونة أو العلبة، واكتب الكميات التي تحتاجها، لنرسل عرض السعر مع العينات.")]],
    [t("How do I get your prices?", "كيف أعرف الأسعار؟"),
      [t("Pharmacies receive the pharmacy price list and traders the wholesale price list, both from the sales manager for their region. Hospitals and tenders receive a quotation for their quantities. ", "تحصل الصيدليات على قائمة أسعار الصيدليات، والتجار على قائمة أسعار الجملة، من مدير مبيعات المنطقة. وتحصل المستشفيات والمناقصات على عرض سعر لكمياتها. "),
       [t("Contact us", "تواصل معنا"), "contact"], "."]],
    [t("Which parts of Egypt do you cover?", "ما المناطق التي تغطونها في مصر؟"),
      [t("Every governorate, through four regions, each with its own sales manager: Cairo and the Canal, the Delta, Alexandria and West Delta, and Upper Egypt.", "كل محافظات الجمهورية، عبر أربع مناطق لكل منها مدير مبيعات: القاهرة والقناة، والدلتا (بحري)، والإسكندرية وغرب الدلتا، والصعيد (قبلي).")]],
    [t("Do you take part in tenders?", "هل تتقدمون للمناقصات؟"),
      [t("Yes. We prepare the items and documents the specification asks for, and copies of our licences and certificates go into the tender file. ", "نعم. نجهّز الأصناف والمستندات التي تطلبها كراسة الشروط، ونسخ التراخيص والشهادات ضمن ملف المناقصة. "),
       [t("Government hospitals and tenders", "المستشفيات الحكومية والمناقصات"), "tenders"], "."]],
    [t("Can you import items you do not make?", "هل تستوردون أصنافًا خارج منتجاتكم؟"),
      [t("Yes, on request. Send the item, its specification and the quantity from the ", "نعم، حسب الطلب. أرسل الصنف ومواصفته وكميته من "),
       [t("import page", "صفحة الاستيراد"), "services/import"], t(", and we reply with a written offer.", "، ونرد عليك بعرض مكتوب.")]],
    [t("Do you export?", "هل تصدّرون؟"),
      [t("Yes. Our export department serves hospitals, medical centres and distributors outside Egypt, with lines in Egypt, Saudi Arabia and the United Kingdom. ", "نعم. يخدم قسم التصدير المستشفيات والمراكز الطبية والموزعين خارج مصر، بأرقام في مصر والسعودية والمملكة المتحدة. "),
       [t("Export", "التصدير"), "services/export"], "."]],
    [t("Which licences and certificates do you hold?", "ما التراخيص والشهادات المتوفرة لديكم؟"),
      [t("The factory is licensed by the Egyptian Drug Authority and holds an ISO 13485 certificate for its quality management system. It is also in the industrial register and the exporters’ register. Copies of the licences and certificates are available on request.", "المصنع مرخص من هيئة الدواء المصرية، وحاصل على شهادة ISO 13485 لنظام إدارة الجودة، وله سجل صناعي وبطاقة قيد في سجل المصدرين. ونسخ التراخيص والشهادات متاحة عند الطلب.")]],
    [t("What is your minimum order?", "ما الحد الأدنى للطلب؟"),
      [t("It depends on the product and the packaging. Your quotation states the exact figure.", "يختلف حسب المنتج والتغليف، ويحدده عرض السعر بدقة.")]],
    [t("Can you manufacture under our brand?", "هل تصنّعون باسم علامتنا التجارية؟"),
      [t("Yes. ", "نعم. "), [t("See how private label works", "اطّلع على طريقة التصنيع بعلامتك الخاصة"), "services/oem"], "."]],
    [t("Can we visit the factory?", "هل يمكن زيارة المصنع؟"),
      [t("Yes. Ask the sales manager for your region to arrange a visit.", "نعم. اطلب من مدير مبيعات منطقتك ترتيب الزيارة.")]],
  ];
}

const plain = ([before, link, after]: Answer) => before + (link ? link[0] + (after ?? "") : "");

export default function Faq({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  const list = faqs(lang);
  const answer = ([before, to, after]: Answer): ReactNode => (to ? <>{before}<Link href={link(to[1])}>{to[0]}</Link>{after}</> : before);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })),
      }} />
      <Head title={t("Frequently asked questions", "الأسئلة الشائعة")} />
      <div className="wrap narrow"><div className="card folds">
        {list.map(([q, a]) => <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{answer(a)}</p></details>)}
      </div></div>
    </>
  );
}
