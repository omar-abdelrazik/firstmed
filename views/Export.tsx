import { ExportLines } from "@/components/Coverage";
import { Icon } from "@/components/Icon";
import { Img, SHOW, whiteOn } from "@/components/Img";
import { OrderForm } from "@/components/OrderForm";
import { PageHead, RangeArt, Steps, SubNav } from "@/components/PageHead";
import { tint } from "@/components/Products";
import { ORDER_GROUPS } from "@/lib/data";
import { fmt, i18n, type Lang } from "@/lib/i18n";
import { boxLine, cartonLine } from "@/lib/packing";
import type { PageMeta } from "@/lib/seo";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("Export | 3MA Medical Supplies Group", "التصدير | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA exports Right Pro wound care and eye care products and non-woven swabs and fabric, made in Egypt, to hospitals, medical centres and distributors abroad. Export department lines in Egypt, Saudi Arabia and the United Kingdom, packing data for every carton, and an enquiry form.", "تصدّر 3MA منتجات رايت برو للعناية بالجروح والعين، وسواب وثوب النون ووفن، صنع في مصر، إلى المستشفيات والمراكز الطبية والموزعين في الخارج. أرقام قسم التصدير في مصر والسعودية والمملكة المتحدة، وبيانات التعبئة لكل كرتونة، ونموذج استفسار."),
  };
};

export default function Export({ lang }: { lang: Lang }) {
  const I = i18n(lang);
  const { t, tt, link } = I;
  const made = ORDER_GROUPS.filter((g) => g.product.made);
  return (
    <>
      <PageHead kind="art" title={t("Export", "التصدير")} art={<RangeArt lang={lang} />}
        lead={t("We export our factory’s products to hospitals, medical centres and distributors outside Egypt, through an export department with lines in Egypt, Saudi Arabia and the United Kingdom.", "نصدّر منتجات مصنعنا إلى المستشفيات والمراكز الطبية والموزعين خارج مصر، عبر قسم تصدير بأرقام في مصر والسعودية والمملكة المتحدة.")}
        crumbs={[[t("Home", "الرئيسية"), link("")], [t("Export", "التصدير"), null]]} />

      <SubNav lang={lang} items={[
        ["offer", t("For importers", "للمستورد")],
        ["range", t("Export range", "منتجات التصدير")],
        ["contacts", t("Export department", "قسم التصدير")],
        ["enquiry", t("Export enquiry", "استفسار تصدير")],
      ]} />

      <section className="sec" id="offer" aria-labelledby="offer-title">
        <div className="wrap split">
          <div className="split-media">
            {/* a wide photo cropped to fill a 4:3 frame shows about 1.6 times the frame's width */}
            <Img src="img/hero/still-life.webp" show="(max-width: 700px) 160vw, 900px" alt={t("Right Pro boxes with an adhesive dressing and an eye patch", "علب رايت برو، ومعها غيار لاصق وغطاء عين")} />
          </div>
          <div className="split-copy">
            <h2 id="offer-title">{t("What an importer gets", "ما يحصل عليه المستورد")}</h2>
            <p>{t("Everything you need to register, price and ship the products in your market is available before you order.", "كل ما تحتاجه لتسجيل المنتجات وتسعيرها وشحنها إلى سوقك متاح قبل أن تطلب.")}</p>
            <ul className="checklist">
              {[
                [t("Made in Egypt.", "صنع في مصر."), t("Right Pro products from 3MA’s own factory.", "منتجات رايت برو من مصنع 3MA.")],
                [t("Arabic and English labelling.", "بيانات العبوة بالعربية والإنجليزية."), t("Name, size and pieces per box on every box.", "الاسم والمقاس وعدد القطع على كل علبة.")],
                [t("Full packing data.", "بيانات التعبئة كاملة."), t("Pieces per box and boxes per carton for every item, to plan a shipment.", "عدد القطع في العلبة والعلب في الكرتونة لكل صنف، لحساب الشحنة.")],
                [t("Export documents.", "مستندات التصدير."), t("We meet the requirements and hold the licences and certificates needed for export. Copies are available on request.", "نستوفي الشروط والتراخيص والشهادات اللازمة للتصدير، ونسخها متاحة عند الطلب.")],
              ].map(([b, rest]) => <li key={b}><Icon name="check" /><span><strong>{b}</strong> {rest}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec--mist" id="range" aria-labelledby="range-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="range-title">{t("Export range", "منتجات التصدير")}</h2>
            <p>{t("Packing as printed on our cartons. Prices are quoted by the export department for your quantity and destination.", "بيانات التعبئة كما هي مطبوعة على الكراتين. ويرسل قسم التصدير الأسعار حسب الكمية وجهة الشحن.")}</p>
          </div>
          <div className="xt" role="region" aria-labelledby="range-title" tabIndex={0}>
            <table className="xtable">
              <thead>
                <tr>
                  <th scope="col">{t("Item", "الصنف")}</th>
                  <th scope="col">{t("Size", "المقاس")}</th>
                  <th scope="col">{t("Pieces per box", "القطع في العلبة")}</th>
                  <th scope="col">{t("Boxes per carton", "العلب في الكرتونة")}</th>
                  <th scope="col">{t("Pieces per carton", "القطع في الكرتونة")}</th>
                </tr>
              </thead>
              {made.map((g) => (
                <tbody key={g.product.id}>
                  {g.rows.map((r, i) => (
                    <tr key={r.id}>
                      {i === 0 && (
                        <th scope="rowgroup" rowSpan={g.rows.length}>
                          <span className="xt-prod">
                            <Img src={g.product.img} alt="" show={SHOW.thumb} style={tint(g.product)} className={whiteOn(g.product)} />
                            <span>{g.product.line && <span className="line-tag">{tt(g.product.line)}</span>}{tt(g.product.name)}</span>
                          </span>
                        </th>
                      )}
                      <td>{tt(r.label)}</td>
                      <td className="num">{r.pcs ? r.pcs : g.unit === "roll" ? t("By the bolt", "بالثوب") : "–"}</td>
                      <td className="num">{r.carton ? r.carton : t("On request", "حسب الطلب")}</td>
                      <td className="num">{r.carton && r.pcs ? fmt(r.pcs * r.carton) : "–"}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <ul className="xl">
            {made.map((g) => (
              <li key={g.product.id} className="xl-group">
                <div className="xl-head">
                  <Img src={g.product.img} alt="" show={SHOW.thumb} style={tint(g.product)} className={whiteOn(g.product)} />
                  <div>{g.product.line && <span className="line-tag">{tt(g.product.line)}</span>}<strong>{tt(g.product.name)}</strong></div>
                </div>
                <ul className="xl-rows">
                  {g.rows.map((r) => (
                    <li key={r.id}>
                      <span className="xl-size">{tt(r.label)}</span>
                      <span className="xl-pack">
                        {r.pcs ? (g.unit === "pack" ? t(`Pack of ${r.pcs}`, `عبوة ${r.pcs} قطعة`) : boxLine(I, r.pcs)) : g.unit === "roll" ? t("By the bolt", "بالثوب") : null}
                        <br />
                        {r.carton && r.pcs ? cartonLine(I, r.carton, r.pcs) : t("Carton: on request", "الكرتونة: حسب الطلب")}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--forest" id="contacts" aria-labelledby="contacts-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="contacts-title">{t("Export department", "قسم التصدير")}</h2>
            <p>
              {t("Call or WhatsApp us", "اتصل بنا أو راسلنا على واتساب")}
              <span className="qr-hint">{t(", or scan a code with your phone", "، أو امسح الرمز بكاميرا هاتفك")}</span>. {t("The UK line takes WhatsApp only.", "رقم المملكة المتحدة للواتساب فقط.")}
            </p>
          </div>
          <ExportLines lang={lang} />
        </div>
      </section>

      <section className="sec" id="enquiry" aria-labelledby="enquiry-title">
        <div className="wrap order-wrap">
          <div className="sec-head">
            <h2 id="enquiry-title">{t("Send an export enquiry", "أرسل استفسار تصدير")}</h2>
            <p>{t("Choose the items and quantities, in boxes or cartons, then the export line. You will receive a quotation with the price, lead time and documents.", "اختر الأصناف والكميات بالعلبة أو بالكرتونة، ثم رقم قسم التصدير. ويصلك عرض بالسعر وموعد الشحن والمستندات.")}</p>
          </div>
          <OrderForm lang={lang} mode="export" />
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="xsteps-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="xsteps-title">{t("How export orders work", "خطوات طلب التصدير")}</h2></div>
          <Steps items={[
            [t("Send your enquiry", "أرسل استفسارك"), t("Items and quantities, and the destination country and port.", "الأصناف والكميات، ودولة وميناء الوصول.")],
            [t("Receive the quotation", "استلم عرض السعر"), t("Price, lead time and the documents for your market, in writing.", "السعر وموعد الشحن والمستندات اللازمة لسوقك، مكتوبة.")],
            [t("Confirm and ship", "أكّد واشحن"), t("We prepare the cartons and ship as agreed in the quotation.", "نجهّز الكراتين ونشحنها كما ورد في عرض السعر.")],
          ]} />
        </div>
      </section>
    </>
  );
}
