import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Img, SHOW, whiteOn } from "@/components/Img";
import { PageHead, Panel, RangeArt, SubNav } from "@/components/PageHead";
import { Facts, SizeCards, SpecTable, VariantCards, addLink, tint } from "@/components/Products";
import { CONTACT, MADE_COUNTS, ORDER_ROW, PRODUCTS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Manufacturing | 3MA Medical Supplies Group", "التصنيع | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA’s factory in Menoufia makes and packs the Right Pro range: adhesive dressings in five sizes, absorbent dressings in three sizes and the adhesive eye patch for adults and children, plus non-woven swabs and fabric. Sizes, boxes and cartons for every item.", "مصنع 3MA بمحافظة المنوفية يصنع منتجات رايت برو ويعبّئها: الغيار الطبي اللاصق بخمسة مقاسات، والغيار عالي الامتصاص بثلاثة مقاسات، وغطاء العين اللاصق للكبار وللأطفال، ومعها سواب وثوب النون ووفن. المقاسات والعلب والكراتين لكل صنف."),
  };
};

export default function Manufacturing({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  const [products, items] = MADE_COUNTS;
  return (
    <>
      <PageHead kind="art" title={t("Manufacturing", "التصنيع")} art={<RangeArt lang={lang} />}
        lead={t("3MA’s factory is in Menoufia. It started production in 2022, and makes and packs the Right Pro range for wound care and eye care, and non-woven swabs and fabric.", "مصنع 3MA بمحافظة المنوفية. بدأ الإنتاج عام 2022، ويصنع منتجات رايت برو للعناية بالجروح والعين، وسواب وثوب النون ووفن، ويعبّئها.")}
        crumbs={[[t("Home", "الرئيسية"), link("")], [t("Manufacturing", "التصنيع"), null]]} />

      <SubNav lang={lang} items={[
        ["range", t("What the factory makes", "ما ينتجه المصنع")],
        ["packing", t("Packing and labels", "التعبئة والبيانات")],
        ["quality", t("Documents and visits", "المستندات والزيارات")],
        ["private-label", t("Private label", "التصنيع بعلامتك")],
      ]} />

      <section className="sec" id="range" aria-labelledby="range-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="range-title">{t("What the factory makes", "ما ينتجه المصنع")}</h2>
            <p>{t(`${products} products in ${items} items. Each item below shows its box and pouch, the pieces in a box and the boxes in a carton, as they appear in our catalogue.`, `${products} منتجات في ${items} صنفًا. لكل صنف هنا علبته وعبوته، وعدد القطع في العلبة، وعدد العلب في الكرتونة، كما في كتالوج 3MA.`)}</p>
          </div>

          {PRODUCTS.filter((p) => p.made).map((p) => (
            <article key={p.id} className="mprod" id={`make-${p.id}`} aria-labelledby={`make-${p.id}-title`}>
              <header className="mprod-head">
                <div>
                  {p.line && <p className="line-tag">{tt(p.line)}</p>}
                  <h3 id={`make-${p.id}-title`}>{tt(p.name)}</h3>
                  <p>{tt(p.desc)}</p>
                </div>
                {p.sizes
                  ? <p className="mprod-badge"><strong>{p.sizes.length}</strong><span>{t("sizes", "مقاسات")}</span></p>
                  : <p className="mprod-badge mprod-badge--one"><span>{tt(p.badge!)}</span></p>}
              </header>
              {p.sizes ? <SizeCards lang={lang} p={p} /> : p.variants ? <VariantCards lang={lang} p={p} /> : (
                <div className="mprod-one">
                  <span className="szc-photo" style={tint(p)}><Img src={p.img} alt={tt(p.name)} show={SHOW.wide} className={whiteOn(p)} /></span>
                  <div className="mprod-one-body">
                    <SpecTable lang={lang} rows={p.spec} />
                    <Link className="btn btn--line" href={addLink(lang, ORDER_ROW[p.id])}>{t("Add to a supply request", "أضف إلى طلب توريد")}</Link>
                  </div>
                </div>
              )}
              <Facts lang={lang} p={p} />
            </article>
          ))}
        </div>
      </section>

      <section className="sec sec--mist" id="packing" aria-labelledby="film-title">
        <div className="wrap split">
          <div className="films">
            <Img src="img/detail/film-right-pro-crop.webp" className="f1" show={SHOW.half} alt={t("Printed pouch film for the Right Pro adhesive dressing", "فيلم عبوات غيار رايت برو المطبوع")} />
            <Img src="img/detail/film-eye-pad.webp" className="f2" show={SHOW.half} alt={t("Printed pouch film for the Right Pro eye patch", "فيلم عبوات غطاء العين اللاصق")} />
          </div>
          <div className="split-copy">
            <h2 id="film-title">{t("Packing and labels", "التعبئة والبيانات")}</h2>
            <p>{t("Every piece is packed in its own pouch. Each layer of packing carries the information the next person in the chain needs.", "كل قطعة في عبوة مستقلة، وكل مرحلة من التعبئة تحمل البيانات التي يحتاجها من يتسلمها بعدنا.")}</p>
            <ul className="checklist">
              <li><Icon name="check" /><span>{t("The pouch: product name, production and expiry dates, and “Made in Egypt”.", "العبوة: اسم المنتج، وتاريخ الإنتاج وتاريخ الانتهاء، وعبارة «صنع في مصر».")}</span></li>
              <li><Icon name="check" /><span>{t("The box: name, size and pieces per box, in Arabic and English.", "العلبة: الاسم والمقاس وعدد القطع، بالعربية والإنجليزية.")}</span></li>
              <li><Icon name="check" /><span>{t("The carton: the number of boxes inside.", "الكرتونة: عدد العلب بداخلها.")}</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec" id="quality" aria-labelledby="quality-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="quality-title">{t("Documents and visits", "المستندات والزيارات")}</h2></div>
          <div className="trio trio--tinted">
            <div>
              <h3>{t("Licences and certificates", "التراخيص والشهادات")}</h3>
              <p>{t("We meet the requirements and hold the licences and certificates our work needs. Copies are available on request, for tenders and supplier files.", "نستوفي الشروط والتراخيص والشهادات اللازمة لعملنا، ونسخها متاحة عند الطلب لملفات المناقصات واعتماد الموردين.")}</p>
            </div>
            <div>
              <h3>{t("Visit the factory", "زيارة المصنع")}</h3>
              <p>{t("Hospitals and distributors assessing us as a supplier are welcome to visit. Your area sales manager arranges the date.", "نرحب بزيارة المستشفيات والموزعين الذين يقيّموننا كمورّد، ويرتب مدير مبيعات منطقتك موعد الزيارة.")}</p>
            </div>
            <div>
              <h3>{t("Location", "الموقع")}</h3>
              <p>{t("Menoufia governorate, in the Nile Delta.", "محافظة المنوفية، في دلتا النيل.")}</p>
              <p><a className="btn btn--line btn--sm" href={CONTACT.maps} target="_blank" rel="noopener"><Icon name="pin" /> {t("Open in Google Maps", "افتح في خرائط جوجل")}</a></p>
            </div>
          </div>
        </div>
      </section>

      <Panel sid="private-label" id="oem-title" title={t("Made in our factory, under your brand", "من مصنعنا، باسم علامتك التجارية")}
        text={t("Your brand on the pouch and the box, with the pack count your market needs.", "علامتك التجارية على العبوة والعلبة، وبعدد القطع الذي يحتاجه سوقك.")}
        action={<Link className="btn btn--primary" href={link("services/oem")}>{t("How private label works", "طريقة التصنيع بعلامتك")}</Link>} />
    </>
  );
}
