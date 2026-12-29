import Link from "next/link";
import { Part, Points, Steps, Tiles } from "@/components/blocks";
import { Clients, Licences } from "@/components/People";
import { Still } from "@/components/Still";
import { BUYERS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { ORDER, QUOTE, SAMPLES } from "@/lib/nav";
import type { PageMeta } from "@/lib/seo";
import { whole } from "@/lib/words";

const find = (id: string) => BUYERS.find((b) => b.id === id)!;

export const meta = (lang: Lang, id: string): PageMeta => {
  const { t, tt } = i18n(lang), b = find(id);
  return { title: `${tt(b.title)} | ${t("3MA Medical Supplies Group", "مجموعة 3MA للمستلزمات الطبية")}`, description: tt(b.about) };
};

/** A page for one kind of buyer, made for adverts to open on: what we offer them, who already buys from us, the products, and how an order goes. The header remembers that it was read, so the order form opens on their kind. */
export default function Buyer({ lang, id }: { lang: Lang; id: string }) {
  const { t, tt, link } = i18n(lang), b = find(id), order = link(ORDER);
  const ask = b.samples ? SAMPLES : QUOTE;
  return (
    <>
      <Still photo={b.photo} alt={tt(b.alt)}>
        <h1>{tt(b.title)}</h1>
        <p>{tt(b.lead)}</p>
        <div className="acts"><Link className="btn warm" href={order}>{tt(ask)}</Link>{b.prices ? <Link className="btn" href={`${order}?prices=1`}>{t("Price list", "قائمة الأسعار")}</Link> : <a className="btn" href="#range">{t("Products", "المنتجات")}</a>}</div>
      </Still>
      <Part title={t("What we offer you", "ما نقدّمه لك")}><Points items={b.points.map((x) => ({ id: x.id, name: tt(x.name), text: whole(tt(x.text)), more: x.more && [tt(x.more.name), link(x.more.path)] as [string, string] }))} /></Part>
      <Clients lang={lang} />
      <Part id="range" title={t("What we supply", "ما نورّده")}><Tiles lang={lang} /></Part>
      <Steps lang={lang} of={b.steps} ask={ask} />
      <Licences lang={lang} />
    </>
  );
}
