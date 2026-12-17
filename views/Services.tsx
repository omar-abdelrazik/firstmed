import Link from "next/link";
import { ActivityCards } from "@/components/Activities";
import { Img, SHOW } from "@/components/Img";
import { Ordering, PageHead, RangeArt } from "@/components/PageHead";
import { SERVICES } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import type { PageMeta } from "@/lib/seo";
import { TONES, type TileArt } from "./Home";

export const meta = (lang: Lang): PageMeta => {
  const { t } = i18n(lang);
  return {
    title: t("What we do | 3MA Medical Supplies Group", "أنشطة 3MA | مجموعة 3MA للمستلزمات الطبية"),
    description: t("3MA Medical Supplies Group manufactures, supplies, imports and exports medical supplies, for hospitals, clinics, pharmacies, tenders, traders and private-label brands.", "مجموعة 3MA للمستلزمات الطبية تصنّع وتورّد وتستورد وتصدّر المستلزمات الطبية، للمستشفيات والعيادات والصيدليات والمناقصات والتجار والعلامات التجارية الخاصة."),
  };
};

const ARTS: TileArt[] = [
  [["img/products/right-pro-10x12.webp", { width: "52%", insetInlineStart: "2%", bottom: "-6%" }], ["img/products/eye-pad-oval.webp", { width: "24%", insetInlineStart: "58%", bottom: "8%" }]],
  [["img/products/right-pro-10x25.webp", { width: "66%", insetInlineStart: 0, bottom: "34%" }], ["img/products/pad-rectangular.webp", { width: "44%", insetInlineStart: "48%", bottom: "3%" }]],
  [["img/products/right-pro-10x35.webp", { width: "72%", insetInlineStart: "-2%", bottom: "4%" }], ["img/products/right-pro-6x8.webp", { width: "24%", insetInlineStart: "66%", bottom: "24%" }]],
];
const OEM_ART: TileArt = [
  ["img/detail/film-eye-pad.webp", { width: "58%", insetInlineStart: "4%", bottom: "-10%", borderRadius: "10px", transform: "rotate(-4deg)" }],
  ["img/products/right-pro-10x18.webp", { width: "44%", insetInlineStart: "52%", bottom: "8%" }],
];

export default function Services({ lang }: { lang: Lang }) {
  const { t, tt, link } = i18n(lang);
  const art = (list: TileArt) => (
    <div className="tile-art" aria-hidden="true">{list.map(([src, style]) => <Img key={src} src={src} alt="" show={SHOW.tile} style={style} />)}</div>
  );
  return (
    <>
      <PageHead kind="art" title={t("What we do", "أنشطة 3MA")} art={<RangeArt lang={lang} />}
        lead={t("Manufacturing, supply, import and export under one management, each with its own page, contacts and request form.", "التصنيع والتوريد والاستيراد والتصدير تحت إدارة واحدة، ولكل نشاط صفحته وأرقام التواصل ونموذج الطلب الخاص به.")} />

      <section className="sec" aria-labelledby="acts-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="acts-title">{t("Four activities", "أربعة أنشطة")}</h2></div>
          <ActivityCards lang={lang} />
        </div>
      </section>

      <section className="sec sec--mist" aria-labelledby="whom-title">
        <div className="wrap"><div className="sec-head"><h2 id="whom-title">{t("Who we supply", "لمن نورّد")}</h2></div></div>
        <div className="wrap tiles tiles--2">
          {SERVICES.map((g, i) => (
            <Link key={g.slug} className={`tile tile--${TONES[i]}`} href={link(g.slug)}>
              <div>
                <h3>{tt(g.title)}</h3>
                <p>{tt(g.lead)}</p>
                <ul>{g.items.map((it) => <li key={it.id}>{tt(it.name)}</li>)}</ul>
              </div>
              {art(ARTS[i])}
            </Link>
          ))}
          <Link className="tile tile--mint" href={link("services/oem")}>
            <div>
              <h3>{t("Private label", "التصنيع بعلامتك الخاصة")}</h3>
              <p>{t("Your brand on products made in our factory: pouch, box and pack count.", "علامتك التجارية على منتجات من مصنعنا: العبوة والعلبة وعدد القطع.")}</p>
            </div>
            {art(OEM_ART)}
          </Link>
        </div>
      </section>

      <section className="sec" aria-labelledby="order-title">
        <div className="wrap">
          <div className="sec-head"><h2 id="order-title">{t("How supply works", "خطوات التوريد")}</h2></div>
          <Ordering lang={lang} />
        </div>
      </section>
    </>
  );
}
