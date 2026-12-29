import { OrderClient } from "./OrderClient";
import { countries, exportLines, governorates, itemGroups, managers } from "@/lib/items";
import type { Lang } from "@/lib/i18n";

/** The order form: 'supply' inside Egypt, answered by the region's sales manager; 'export' abroad, answered by the export department. */
export const OrderForm = ({ lang, mode }: { lang: Lang; mode: "supply" | "export" }) => (
  <OrderClient lang={lang} mode={mode} groups={itemGroups(lang)} places={mode === "export" ? countries(lang) : governorates(lang)} people={mode === "export" ? exportLines(lang) : managers(lang)} />
);
