import { OrderFormClient, type OrderGroupView, type OrderTo } from "./OrderFormClient";
import { EXPORT, ORDER_GROUPS, REGIONS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { boxLine } from "@/lib/packing";

/**
 * The request form for supply (mode 'supply', sent to the region's sales manager)
 * and export (mode 'export', sent to the chosen export line). Nothing is stored.
 */
export function OrderForm({ lang, mode }: { lang: Lang; mode: "supply" | "export" }) {
  const I = i18n(lang);
  const { t, tt, ar } = I;
  const groups: OrderGroupView[] = ORDER_GROUPS.map(({ product: p, unit, rows }) => ({
    id: p.id, name: tt(p.name), line: p.line && tt(p.line), badge: p.badge && tt(p.badge), img: p.img, bg: p.bg, white: !!p.white,
    rows: rows.map((r) => ({
      id: r.id, size: tt(r.label), pcs: r.pcs, carton: r.carton, unit,
      pack: r.carton ? boxLine(I, r.pcs!) : unit === "pack" ? t(`Pack of ${r.pcs}`, `عبوة ${r.pcs} قطعة`) : t("Sold by the bolt", "يُباع بالثوب"),
      cartonLine: r.carton ? t(`Carton: ${r.carton} boxes`, `الكرتونة: ${r.carton} علبة`) : undefined,
    })),
  }));
  const to: OrderTo[] = mode === "export"
    ? EXPORT.lines.map((x) => ({ value: x.wa, name: t("Export department, ", "قسم التصدير، ") + tt(x.country), title: tt(x.country), num: x.display, waOnly: !x.call }))
    : REGIONS.map((r) => ({ value: r.wa, name: t("Sales manager, ", "مدير مبيعات ") + tt(r.name), title: tt(r.name), num: ar ? r.local : r.intl, waOnly: false }));
  return <OrderFormClient lang={lang} mode={mode} groups={groups} to={to} />;
}
