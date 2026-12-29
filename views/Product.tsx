import { PackTable, Part, Tiles } from "@/components/blocks";
import { Show } from "@/components/Buy";
import { Icon } from "@/components/Icon";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { itemGroup } from "@/lib/items";
import type { PageMeta } from "@/lib/seo";
import { whole } from "@/lib/words";

const START: Record<string, string> = { "right-pro": "right-pro:10x18", pads: "pads:10x20" };
const find = (id: string) => PRODUCTS.find((p) => p.id === id)!;

export const meta = (lang: Lang, id: string): PageMeta => {
  const { t, tt } = i18n(lang), p = find(id), name = p.line ? t(`${p.line[0]} ${p.name[0]}`, `${p.name[1]} ${p.line[1]}`) : tt(p.name);
  return { title: `${name} | ${t("3MA Medical Supplies Group", "مجموعة 3MA للمستلزمات الطبية")}`, description: `${tt(p.desc)} ${tt(p.short)}.` };
};

export default function Product({ lang, id }: { lang: Lang; id: string }) {
  const { t, tt, link } = i18n(lang), p = find(id);
  return (
    <>
      <div className="wrap product-page">
        <Link className="back" href={link("products")}><Icon name="next" size={18} />{t("Products", "المنتجات")}</Link>
        <Show lang={lang} groups={[itemGroup(lang, id)]} desc={whole(tt(p.desc))} start={{ [id]: START[id] ?? itemGroup(lang, id).rows[0].id }} top />
        <section className="card uses">
          <div><h2>{t("Uses", "الاستخدامات")}</h2><ul>{p.uses!.map((x) => <li key={x[0]}>{whole(tt(x))}</li>)}</ul></div>
          <div><h2>{t("Benefits", "المميزات")}</h2><ul>{p.benefits!.map((x) => <li key={x[0]}>{whole(tt(x))}</li>)}</ul></div>
        </section>
      </div>
      <Part title={t("Sizes and packing", "المقاسات والتعبئة")}><PackTable lang={lang} only={id} /></Part>
      <Part title={t("Other products", "منتجات أخرى")}><Tiles lang={lang} not={id} most={4} /></Part>
    </>
  );
}
