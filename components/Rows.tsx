import Link from "next/link";
import type { ReactNode } from "react";
import { Img, SHOW } from "./Img";
import { Panel } from "./PageHead";
import { i18n, type Lang } from "@/lib/i18n";

/** One kind of buyer: a product in a circle beside what we do for them. */
export function Row({ id, img, alt, title, text, action }: { id: string; img: string; alt: string; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="row" id={id}>
      <div className="row-media"><div className="stage-circle"><Img src={img} alt={alt} show={SHOW.circle} /></div></div>
      <div className="row-copy">
        <h2>{title}</h2>
        <p>{text}</p>
        {action}
      </div>
    </div>
  );
}

/** The closing panel of the buyer pages: open the request form. */
export function RequestPanel({ lang }: { lang: Lang }) {
  const { t, link } = i18n(lang);
  return (
    <Panel id="req-title" title={t("Request a supply order", "اطلب توريدة")}
      text={t("Choose items and quantities, and send the request to the sales manager for your region.", "اختر الأصناف والكميات، وأرسل الطلب إلى مدير مبيعات منطقتك.")}
      action={<Link className="btn btn--primary" href={link("services/supply#request")}>{t("Open the request form", "افتح نموذج الطلب")}</Link>} />
  );
}
