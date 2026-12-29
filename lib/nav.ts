/** Where the site leads, once, for the header, the phone's bar and the footer. */
import type { IconName } from "@/components/Icon";
import { BUYERS, type L } from "./data";

export interface Place { path: string; name: L; icon: IconName }
export const ORDER = "services/supply";
/** What the order button says, in the words this market uses. Hospitals are asked for samples. */
export const QUOTE: L = ["Request a quote", "اطلب عرض سعر"];
export const SAMPLES: L = ["Request samples", "اطلب عينات"];
/** Where that button leads: one form for both. Whoever pressed "samples" finds each item start as a sample, everyone else as a carton. */
export const asks = (what: L): string => (what === SAMPLES ? `${ORDER}?samples=1` : ORDER);
/** What we do, under one name in a laptop's header. The supply page introduces the kinds of buyers; the order form is a step further. */
export const SERVICES: Place[] = [
  { path: "supply", name: ["Supply", "التوريدات"], icon: "supply" },
  { path: "manufacturing", name: ["Manufacturing", "التصنيع"], icon: "factory" },
  { path: "services/import", name: ["Import", "الاستيراد"], icon: "import" },
  { path: "services/export", name: ["Export", "التصدير"], icon: "globe" },
];
/** Who we do it for: a page each. */
export const WHO: Place[] = BUYERS.map((b) => ({ path: b.id, name: b.name, icon: b.icon }));
export const PRODUCTS_PAGE: Place = { path: "products", name: ["Products", "المنتجات"], icon: "products" };
export const LABEL: Place = { path: "services/oem", name: ["Private label", "التصنيع بعلامتك"], icon: "brand" };
export const HOUSE: Place[] = [
  { path: "about", name: ["About us", "من نحن"], icon: "people" },
  { path: "faq", name: ["Questions", "الأسئلة الشائعة"], icon: "question" },
  { path: "contact", name: ["Contact us", "تواصل معنا"], icon: "contact" },
];
/** The sheet behind "More" on a phone: nine and no groups, as Omar chose it. */
export const MORE: Place[] = [
  SERVICES[1], SERVICES[2], SERVICES[3],
  { path: "hospitals", name: ["Hospitals", "المستشفيات"], icon: "hospital" },
  { path: "tenders", name: ["Tenders", "المناقصات"], icon: "tender" },
  { path: "traders", name: ["Traders", "التجار"], icon: "trader" },
  LABEL, HOUSE[0], HOUSE[1],
];
