import { Icon } from "@/components/Icon";
import { Img, SHOW } from "@/components/Img";
import { PageHead, RangeArt, Steps } from "@/components/PageHead";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Private label | 3MA Medical Supplies Group", "التصنيع بعلامتك الخاصة | مجموعة 3MA للمستلزمات الطبية"),
    description: t("Products made in our factory in Egypt under your brand: your pouch, your box and your pack count, with minimums, documents and dates agreed in writing.", "منتجات من مصنعنا في مصر باسم علامتك التجارية: عبوتك وعلبتك وعدد القطع الذي تريده، مع الاتفاق كتابةً على الحد الأدنى والمستندات والمواعيد."),
  };
};

export default function Oem({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <>
      <PageHead kind="art" title={t("Private label", "التصنيع بعلامتك الخاصة")} art={<RangeArt lang={lang} />}
        lead={t("Products made in our factory, in your pouch and your box, with the pack count your market needs.", "منتجات من مصنعنا، في عبوتك وعلبتك، وبعدد القطع الذي يحتاجه سوقك.")}
        crumbs={[[t("Manufacturing", "التصنيع"), link("manufacturing")], [t("Private label", "التصنيع بعلامتك الخاصة"), null]]} />

      <section className="sec" aria-labelledby="custom-title">
        <div className="wrap split">
          <div className="split-media">
            <Img src="img/detail/film-eye-pad.webp" show={SHOW.half} alt={t("Printed pouch film for the Right Pro eye patch", "فيلم عبوات غطاء العين اللاصق من رايت برو")} />
          </div>
          <div className="split-copy">
            <h2 id="custom-title">{t("What you can customise", "ما يمكن تخصيصه")}</h2>
            <ul className="checklist">
              <li><Icon name="check" /><span>{t("Your brand and artwork on the pouch.", "علامتك وتصميمك على العبوة.")}</span></li>
              <li><Icon name="check" /><span>{t("Your box design, and the languages on it.", "تصميم العلبة، واللغات المكتوبة عليها.")}</span></li>
              <li><Icon name="check" /><span>{t("The number of pieces in each box.", "عدد القطع في العلبة.")}</span></li>
              <li><Icon name="check" /><span>{t("Sizes within our range, such as 6 × 8 to 10 × 35 cm for the adhesive dressing. Ask about others.", "المقاسات ضمن منتجاتنا، مثل 6 × 8 حتى 10 × 35 سم للغيار اللاصق، واسأل عن غيرها.")}</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="agree-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="agree-title">{t("Agreed in writing before production", "نتفق عليه كتابةً قبل الإنتاج")}</h2></div>
          <div className="trio">
            <div>
              <h3>{t("Minimum quantities", "الحد الأدنى للكمية")}</h3>
              <p>{t("Set per product and packaging, and stated in the quote.", "يُحدَّد لكل منتج وتغليف، ويُذكر في عرض السعر.")}</p>
            </div>
            <div>
              <h3>{t("Documents for your market", "مستندات سوقك")}</h3>
              <p>{t("Which documents we provide, and what your market will still require.", "المستندات التي نوفرها، وما سيتطلبه سوقك بعد ذلك.")}</p>
            </div>
            <div>
              <h3>{t("Dates", "المواعيد")}</h3>
              <p>{t("Artwork approval and production dates.", "موعد اعتماد التصميم وموعد الإنتاج.")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="run-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="run-title">{t("How a private-label order runs", "مراحل طلب التصنيع بعلامتك")}</h2></div>
          <Steps items={[
            [t("Brief", "الطلب"), t("Product, size, quantity, target markets and your artwork.", "المنتج والمقاس والكمية والأسواق المستهدفة، وتصميمك.")],
            [t("Quote and proof", "عرض السعر والبروفة"), t("Price, minimums and a print proof for your approval.", "السعر والحد الأدنى، وبروفة طباعة لاعتمادها.")],
            [t("Production", "الإنتاج"), t("We make, pack and label under your brand.", "نصنّع ونعبّئ ونضع البيانات باسم علامتك.")],
            [t("Delivery", "التسليم"), t("As agreed in the quote.", "كما ورد في عرض السعر.")],
          ]} />
        </div>
      </section>
    </>
  );
}
