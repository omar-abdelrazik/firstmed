import { ActivityCards } from "@/components/Activities";
import { Img, SHOW } from "@/components/Img";
import { PageHead, Steps } from "@/components/PageHead";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("About us | 3MA Medical Supplies Group", "من نحن | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA Medical Supplies Group was founded in 2021 by partners with more than thirty years of experience in medical supplies. Who we are, how we work, our vision and mission, and where we are going.", "تأسست مجموعة 3MA للمستلزمات الطبية عام 2021 على يد شركاء تتجاوز خبرتهم في القطاع ثلاثين عامًا. من نحن، وكيف نعمل، ورؤيتنا ورسالتنا، وإلى أين نتجه."),
  };
};

export default function About({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  const years: [string, string][] = [
    ["2021", t("3MA is founded by partners with more than thirty years of experience in the sector.", "تأسيس 3MA على يد شركاء تتجاوز خبرتهم في القطاع ثلاثين عامًا.")],
    ["2022", t("The 3MA factory in Menoufia starts production with the Right Pro adhesive dressing.", "يبدأ مصنع 3MA بمحافظة المنوفية الإنتاج، وأول منتجاته غيار رايت برو الطبي اللاصق.")],
    [t("Today", "اليوم"), t("Manufacturing, supply in every governorate, import, and an export department.", "تصنيع، وتوريد في كل المحافظات، واستيراد، وقسم للتصدير.")],
    [t("Next", "القادم"), t("Wider areas of healthcare, medical devices among them.", "مجالات طبية أوسع، منها الأجهزة الطبية.")],
  ];
  return (
    <>
      <PageHead kind="photo" title={t("About 3MA", "عن 3MA")} photo="img/hero/still-life.webp" pos="100% 60%"
        lead={t("An Egyptian medical supplies company, founded in 2021 by partners with more than thirty years of experience in the sector.", "شركة مصرية للمستلزمات الطبية، تأسست عام 2021 على يد شركاء تتجاوز خبرتهم في القطاع ثلاثين عامًا.")} />

      <section className="sec" aria-labelledby="who-title">
        <div className="wrap split">
          <div className="split-copy">
            <h2 id="who-title">{t("Who we are", "من نحن")}</h2>
            <p>{t("3MA Medical Supplies Group manufactures, supplies, imports and exports medical supplies. We serve private and public hospitals, clinics, pharmacies, traders and distributors in every governorate of Egypt, and hospitals, medical centres and distributors abroad.", "مجموعة 3MA للمستلزمات الطبية تعمل في تصنيع المستلزمات الطبية وتوريدها واستيرادها وتصديرها. نخدم المستشفيات الخاصة والحكومية والعيادات والصيدليات والتجار والموزعين في كل محافظات مصر، والمستشفيات والمراكز الطبية والموزعين في الخارج.")}</p>
            <p>{t("3MA was founded in 2021 by partners with more than thirty years of experience in medical supplies. In 2022 our factory in Menoufia started production, and the Right Pro range for wound care and eye care, and our non-woven swabs and fabric, come from it.", "تأسست 3MA عام 2021 على يد شركاء تتجاوز خبرتهم في قطاع المستلزمات الطبية ثلاثين عامًا. وفي عام 2022 بدأ مصنع 3MA بمحافظة المنوفية الإنتاج، ومنه تخرج منتجات رايت برو للعناية بالجروح والعين، وسواب وثوب النون ووفن.")}</p>
            <p>{t("We make what we make well, import what completes our customers’ needs, and reach each customer through a sales manager in their region or through our export department. Every order has one party answering for the item, the documents and the delivery date.", "نصنع ما نتقن صنعه، ونستورد ما يكمّل احتياجات عملائنا، ونصل إلى كل عميل عبر مدير مبيعات في منطقته أو عبر قسم التصدير. ولكل طلب جهة واحدة مسؤولة عن الصنف والمستندات وموعد التسليم.")}</p>
          </div>
          <div className="split-media">
            <div className="media-panel">
              <Img src="img/hero/range.webp" show={SHOW.half} alt={t("The Right Pro range in its boxes: adhesive dressings, absorbent dressings and the eye patch", "منتجات رايت برو في علبها: الغيار الطبي اللاصق والغيار عالي الامتصاص وغطاء العين")} />
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="path-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="path-title">{t("Our path", "مسيرتنا")}</h2></div>
          <Steps items={years} className="flow flow--years" />
        </div>
      </section>

      <section className="sec" id="vision" aria-label={t("Vision and mission", "الرؤية والرسالة")}>
        <div className="wrap vm">
          <div className="vm-card vm-card--mint">
            <h2>{t("Our vision", "رؤيتنا")}</h2>
            <p>{t("To be an integrated medical group that healthcare in Egypt and the region relies on, in medical supplies and in every field we grow into, medical devices among them.", "أن نكون مجموعة طبية متكاملة يعتمد عليها القطاع الصحي في مصر والمنطقة، في المستلزمات الطبية وفي كل مجال طبي نتوسع إليه، ومنها الأجهزة الطبية.")}</p>
          </div>
          <div className="vm-card vm-card--green">
            <h2>{t("Our mission", "رسالتنا")}</h2>
            <p>{t("To supply hospitals, clinics, pharmacies, distributors and public buyers with the medical supplies they need: clearly specified products, complete documents and prices that suit each buyer, through manufacturing, supply, import and export under one management.", "أن نؤمّن للمستشفيات والعيادات والصيدليات والتجار وجهات الشراء الحكومية احتياجاتها من المستلزمات الطبية، بمنتجات واضحة المواصفات ومستندات كاملة وأسعار تناسب كل جهة، عبر تصنيع وتوريد واستيراد وتصدير تحت إدارة واحدة.")}</p>
          </div>
        </div>
      </section>

      <section className="sec sec--forest" id="pillars" aria-labelledby="pillars-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="pillars-title">{t("Our pillars", "ركائز عملنا")}</h2>
            <p>{t("Four principles behind our decisions, from pricing to the next line of business.", "أربع ركائز تحكم قراراتنا، من التسعير حتى النشاط التالي.")}</p>
          </div>
          <div className="pillars">
            <article className="pillar">
              <h3>{t("Impact", "الأثر")}</h3>
              <p>{t("We judge our work by what reaches healthcare providers:", "نقيس عملنا بما يصل فعلًا إلى مقدّمي الرعاية الصحية:")}</p>
              <ul>
                <li>{t("Medical supplies with consistent specifications, at sensible prices.", "مستلزمات طبية بمواصفات ثابتة وأسعار مناسبة.")}</li>
                <li>{t("A smaller gap between a medical product’s price and its quality.", "فجوة أصغر بين سعر المنتج الطبي وجودته.")}</li>
                <li>{t("Our products available in every governorate.", "منتجاتنا متاحة في كل المحافظات.")}</li>
              </ul>
            </article>
            <article className="pillar">
              <h3>{t("Access", "إتاحة الرعاية الصحية")}</h3>
              <p>{t("Buying power differs from one institution to another. So we offer pack sizes and price lists that suit the hospital, the clinic, the pharmacy and the distributor, with the same specification for all of them.", "تختلف القدرة الشرائية من مؤسسة صحية لأخرى. لذلك نوفّر أحجام عبوات وقوائم أسعار تناسب المستشفى والعيادة والصيدلية والموزع، بالمواصفات نفسها للجميع.")}</p>
            </article>
            <article className="pillar">
              <h3>{t("Industrial excellence", "التميز الصناعي")}</h3>
              <p>{t("We invest in doing the work better:", "نستثمر لنؤدي عملنا بشكل أفضل:")}</p>
              <ul>
                <li>{t("Better manufacturing and higher quality standards.", "تطوير التصنيع ورفع معايير الجودة.")}</li>
                <li>{t("Clear systems for operations, management and sales.", "منظومة واضحة للتشغيل والإدارة والمبيعات.")}</li>
                <li>{t("New production lines and new products.", "خطوط إنتاج ومنتجات جديدة.")}</li>
                <li>{t("Egyptian manufacturing as a competitive advantage, in Egypt and abroad.", "التصنيع المصري ميزة تنافسية، في مصر وخارجها.")}</li>
              </ul>
            </article>
            <article className="pillar">
              <h3>{t("Sustainable growth", "النمو المستدام")}</h3>
              <p>{t("We reinvest what we earn in production capacity, in jobs, and in new areas of healthcare, medical devices among them.", "نعيد استثمار عائدنا في الطاقة الإنتاجية وفرص العمل وفي مجالات طبية جديدة، منها الأجهزة الطبية.")}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="acts-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="acts-title">{t("What we do", "أنشطة 3MA")}</h2>
            <p>{t("Each activity has its own page, with the products, the contacts and the request form that belong to it.", "لكل نشاط صفحته، وفيها منتجاته وأرقام التواصل ونموذج الطلب الخاص به.")}</p>
          </div>
          <ActivityCards lang={lang} />
        </div>
      </section>
    </>
  );
}
