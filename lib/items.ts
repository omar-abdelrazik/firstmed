/** The items people order, with every line about them already written in the page's language. */
import { EXPORT, ORDER_GROUPS, PRODUCTS, REGIONS } from "./data";
import { i18n, type Lang } from "./i18n";
import { boxLine } from "./packing";
import { COUNTRIES, GOVERNORATES } from "./places";
import type { Unit } from "./words";

/** pack: "a box of 20"; holds: that and the carton, in one line */
export interface ItemView { id: string; size: string; pack: string; holds: string; img: string; pcs: number | null; per: number | null; unit: Unit }
export interface GroupView { id: string; name: string; line?: string; note: string; img: string; bg: string; whole: boolean; rows: ItemView[] }

export function itemGroups(lang: Lang): GroupView[] {
  const I = i18n(lang), { t, tt } = I;
  return ORDER_GROUPS.map(({ product: p, unit, rows }) => ({
    id: p.id, name: tt(p.name), line: p.line && tt(p.line), note: p.badge ? tt(p.badge) : tt(p.short), img: p.img, bg: p.bg, whole: !!p.whole,
    rows: rows.map((r) => {
      const pack = r.carton ? boxLine(I, r.pcs!) : unit === "pack" ? t(`Pack of ${r.pcs}`, `عبوة ${r.pcs} قطعة`) : t("Sold by the bolt", "يُباع بالثوب");
      return { id: r.id, size: tt(r.label), pcs: r.pcs, per: r.carton, img: r.img, unit: r.carton ? "carton" : unit, pack, holds: r.carton ? t(`${pack}, ${r.carton}\u00a0boxes\u00a0a\u00a0carton`, `${pack}، والكرتونة\u00a0${r.carton}\u00a0علبة`) : pack };
    }),
  }));
}
export const itemGroup = (lang: Lang, id: string): GroupView => itemGroups(lang).find((g) => g.id === id)!;

/** Who answers an order: the region's sales manager in Egypt, the export department abroad. */
export interface AnswerView { id: string; name: string; wa: string; tel: string; call: boolean }
export const managers = (lang: Lang): AnswerView[] => {
  const { t, tt } = i18n(lang);
  return REGIONS.map((r) => ({ id: r.id, name: t("the sales manager for ", "مدير مبيعات ") + tt(r.name), wa: r.wa, tel: r.tel, call: true }));
};
export const exportLines = (lang: Lang): AnswerView[] => {
  const { t } = i18n(lang);
  return EXPORT.lines.map((x) => ({ id: x.id, name: t("the export department", "قسم التصدير"), wa: x.wa, tel: x.tel, call: x.call }));
};

/** Places to choose from: a governorate brings its region, a country its export line. */
export interface PlaceView { id: string; name: string; to: string }
export const governorates = (lang: Lang): PlaceView[] => GOVERNORATES.map((g) => ({ id: g.id, name: i18n(lang).tt(g.name), to: g.region }));
export const countries = (lang: Lang): PlaceView[] => {
  const names = new Intl.DisplayNames([lang === "ar" ? "ar-EG" : "en"], { type: "region" });
  return COUNTRIES.map((c) => ({ id: c, name: names.of(c) ?? c, to: c === "SA" ? "sa" : c === "GB" ? "uk" : "eg" }));
};
