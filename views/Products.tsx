import Link from "next/link";
import { Img, SHOW, whiteOn } from "@/components/Img";
import { PageHead, RangeArt } from "@/components/PageHead";
import { Facts, SpecTable, VariantCards, addLink, tint } from "@/components/Products";
import { Sizes } from "@/components/Sizes";
import { CATEGORIES, ORDER_ROW, PRODUCTS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Products | 3MA Medical Supplies Group", "المنتجات | مجموعة 3MA للمستلزمات الطبية"),
    description: t("The 3MA range: Right Pro adhesive dressings in five sizes, absorbent dressings in three sizes and the adhesive eye patch, plus non-woven swabs and non-woven fabric. Sizes, pieces per box and boxes per carton for every item.", "منتجات 3MA: غيار رايت برو الطبي اللاصق بخمسة مقاسات، والغيار عالي الامتصاص بثلاثة مقاسات، وغطاء العين اللاصق، ومعها سواب وثوب النون ووفن. المقاسات وعدد القطع في العلبة وعدد العلب في الكرتونة لكل صنف."),
  };
};

export default function Products({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  return (
    <>
      <PageHead kind="art" title={t("Products", "المنتجات")} art={<RangeArt lang={lang} />}
        lead={t("Wound care, eye care and non-woven supplies. Every item with its sizes, its box and pouch, and its packing, as in our catalogue.", "منتجات العناية بالجروح والعين والنون ووفن. لكل صنف مقاساته، وعلبته وعبوته، وبيانات تعبئته، كما في كتالوج 3MA.")} />

      <nav className="subnav" aria-label={t("Product categories", "فئات المنتجات")}>
        <div className="wrap">
          <ul>
            {CATEGORIES.map((c) => <li key={c.id}><a href={`#${c.id}`}>{tt(c.name)}</a></li>)}
            <li><a href="#documents">{t("Product documents", "مستندات المنتجات")}</a></li>
          </ul>
        </div>
      </nav>

      <section className="cat" id="wound" aria-labelledby="wound-title">
        <div className="wrap">
          <div className="cat-head">
            <h2 id="wound-title">{tt(CATEGORIES[0].name)}</h2>
            <p>{tt(CATEGORIES[0].desc)}</p>
          </div>
          <article className="item item--rp" id="right-pro" aria-labelledby="right-pro-title">
            <Sizes lang={lang} p={PRODUCTS[0]} start="10x18" kind="rp" />
          </article>
          <article className="item item--rp" id="pads" aria-labelledby="pads-title">
            <Sizes lang={lang} p={PRODUCTS[1]} start="10x20" kind="pad" />
          </article>
        </div>
      </section>

      {CATEGORIES.filter((c) => c.id !== "wound").map((cat) => (
        <section key={cat.id} className="cat" id={cat.id} aria-labelledby={`${cat.id}-title`}>
          <div className="wrap">
            <div className="cat-head">
              <h2 id={`${cat.id}-title`}>{tt(cat.name)}</h2>
              <p>{tt(cat.desc)}</p>
            </div>
            {PRODUCTS.filter((p) => p.cat === cat.id).map((p) => (
              <article key={p.id} id={p.id} aria-labelledby={`${p.id}-name`}
                       className={`item item--row${p.line ? "" : " item--small-photo"}${p.variants ? " item--variants" : ""}`}>
                {!p.variants && <div className="item-photo" style={tint(p)}><Img src={p.img} alt={tt(p.name)} show={SHOW.wide} className={whiteOn(p)} /></div>}
                <div className="item-body">
                  {p.line && <p className="line-tag">{tt(p.line)}</p>}
                  <h3 id={`${p.id}-name`}>{tt(p.name)}</h3>
                  <p>{tt(p.desc)}</p>
                  {p.variants ? <VariantCards lang={lang} p={p} /> : <SpecTable lang={lang} rows={p.spec} />}
                  <Facts lang={lang} p={p} />
                  {!p.variants && <Link className="btn btn--line" href={addLink(lang, ORDER_ROW[p.id])}>{t("Add to a supply request", "أضف إلى طلب توريد")}</Link>}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="cat" id="documents" aria-labelledby="docs-title">
        <div className="wrap">
          <div className="panel">
            <div>
              <h2 id="docs-title">{t("Product documents", "مستندات المنتجات")}</h2>
              <p>{t("For tenders, product registration and distributor files: tell your sales manager or the export department the product and the market, and we send the documents available for it.", "للمناقصات وتسجيل المنتجات وملفات الموزعين: أخبر مدير مبيعات منطقتك أو قسم التصدير بالمنتج والسوق، ونرسل لك المستندات المتاحة له.")}</p>
            </div>
            <Link className="btn btn--primary" href={link("contact")}>{t("Contact us", "تواصل معنا")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
