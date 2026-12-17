import { Facts, SpecTable } from "./Products";
import { SizeChart, type SizeView } from "./SizeChart";
import type { Product } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { boxLine, cartonLine, cartonN, pcsN } from "@/lib/packing";

/** A product's sizes drawn to scale. In the catalogue with its specification, on the home page with its photo. */
export function Sizes({ lang, p, start, kind, catalog = true }: { lang: Lang; p: Product; start: string; kind: "rp" | "pad"; catalog?: boolean }) {
  const I = i18n(lang);
  const { t, tt, link } = I;
  const cm = t("cm", "سم");
  const sizes: SizeView[] = p.sizes!.map((z) => {
    const size = `${z.w} × ${z.h} ${cm}`;
    return {
      key: z.key, w: z.w, h: z.h, img: z.set, piece: kind === "pad" ? `img/products/pad-${z.key}.webp` : undefined,
      alt: t("Box, pouch and piece, ", "العلبة وعبوة القطعة والقطعة، مقاس ") + size,
      label: size + t(", ", "، ") + boxLine(I, z.pcs), size,
      pack: boxLine(I, z.pcs), carton: cartonLine(I, z.carton, z.pcs), boxn: pcsN(I, z.pcs), cartonn: cartonN(I, z.carton, z.pcs),
    };
  });
  return (
    <SizeChart lang={lang} product={p.id} kind={kind} catalog={catalog} start={start} bg={p.bg} sizes={sizes}
      text={{
        chart: tt(p.name) + t(": sizes drawn to scale", "، المقاسات بنسبها الحقيقية"), cm,
        size: t("Size", "المقاس"), box: t("Box", "العلبة"), carton: t("Carton", "الكرتونة"),
        add: t("Add size to request", "أضف المقاس إلى الطلب"), details: t("Full details", "التفاصيل كاملة"), detailsHref: link(`products#${p.id}`),
        line: p.line && tt(p.line), name: tt(p.name), desc: tt(p.desc),
      }}>
      {catalog && <><Facts lang={lang} p={p} /><SpecTable lang={lang} rows={p.spec} /></>}
    </SizeChart>
  );
}
