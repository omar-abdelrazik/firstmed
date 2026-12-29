/** Counting words: Arabic number agreement (1, 2, 3 to 10, 11 and up), English plurals. */
import { fmt, type Lang } from "./i18n";

/** A sample is one more way to take an item: a piece to try, before a box or a carton. */
export type Unit = "carton" | "box" | "pack" | "roll" | "sample";
export type Counted = Unit | "item" | "piece";

const WORDS: Record<Lang, Record<Counted, string[]>> = {
  ar: {
    item: ["صنف واحد", "صنفان", "أصناف", "صنفًا"],
    piece: ["قطعة واحدة", "قطعتان", "قطع", "قطعة"],
    sample: ["عينة واحدة", "عينتان", "عينات", "عينة"],
    carton: ["كرتونة واحدة", "كرتونتان", "كراتين", "كرتونة"],
    box: ["علبة واحدة", "علبتان", "علب", "علبة"],
    pack: ["عبوة واحدة", "عبوتان", "عبوات", "عبوة"],
    roll: ["ثوب واحد", "ثوبان", "أثواب", "ثوبًا"],
  },
  en: {
    item: ["item", "items"], piece: ["piece", "pieces"], sample: ["sample", "samples"], carton: ["carton", "cartons"],
    box: ["box", "boxes"], pack: ["pack", "packs"], roll: ["bolt", "bolts"],
  },
};

export function count(lang: Lang, n: number, what: Counted): string {
  const w = WORDS[lang][what];
  if (lang === "en") return `${fmt(n)} ${n === 1 ? w[0] : w[1]}`;
  if (n === 1) return w[0];
  if (n === 2) return w[1];
  const last = n % 100;
  return `${fmt(n)} ${last >= 3 && last <= 10 ? w[2] : last < 3 ? w[0].split(" ")[0] : w[3]}`;
}
/** The unit alone, as it stands on a button. */
export const unitName = (lang: Lang, u: Unit): string => (lang === "ar" ? WORDS.ar[u][0].split(" ")[0] : WORDS.en[u][0][0].toUpperCase() + WORDS.en[u][0].slice(1));

/** A size inside a sentence stays on one line. */
export const whole = (s: string): string => s.replace(/(\d) × (\d+)(?: (سم|cm))?/g, (_, a, b, u) => `${a}\u00a0×\u00a0${b}${u ? `\u00a0${u}` : ""}`);

/** Digits typed on an Arabic keyboard, as Western ones. */
export const digits = (s: string): string => s.replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 15));
