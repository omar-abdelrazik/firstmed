import { BUYERS } from "./data";
import { pagePath } from "./i18n";
import type { Unit } from "./words";

/** Sending an order: it is recorded at the factory first and gets a number. WhatsApp comes after, and stands in if recording fails. */
export interface OrderSent {
  id: string; kind: "supply" | "sample" | "export" | "import"; lang: string; buyer: string; name: string; phone: string; email?: string; place: string;
  items: { id: string; n: number; u: string }[]; other?: string; prices?: boolean; note?: string; from?: string;
  /** left empty by people, filled in by programs that fill every box */
  website?: string;
}

/** The order's number, or null when it could not be recorded. */
export async function record(order: OrderSent): Promise<number | null> {
  /* AbortSignal.timeout is missing from iPhones that stopped at iOS 15 */
  const stop = new AbortController(), late = setTimeout(() => stop.abort(), 15_000);
  try {
    const r = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(order), signal: stop.signal });
    const a = (await r.json()) as { number?: number };
    return r.ok && Number.isInteger(a.number) ? a.number! : null;
  } catch { return null; } finally { clearTimeout(late); }
}

/** Enough to call back: an Egyptian mobile is 11 digits, anything else 8 to 15. Kept as typed, with Western digits. */
export function phoneOk(s: string): boolean {
  const n = s.replace(/\D/g, "");
  return /^01/.test(n) ? /^01[0125]\d{8}$/.test(n) : n.length >= 8 && n.length <= 15;
}

/* What the order should know about the visit: the advert or site that sent it with the page it opened on, and the kind of buyer whose page was read.
   Kept until the tab is closed. No personal detail. */
const FROM = "3ma-from", KIND = "3ma-kind";
const keep = (key: string, value: string) => { try { sessionStorage.setItem(key, value); } catch { /* the order only says less */ } };
const kept = (key: string) => { try { return sessionStorage.getItem(key); } catch { return null; } };
/** What adverts add to their links by themselves, for the ones that were not tagged. */
const CLICKS = [["gclid", "google ads"], ["ttclid", "tiktok"], ["fbclid", "facebook or instagram"]] as const;
let done = false;

/** Counts once for every page that loads. A new advert replaces the last one; moving around the site changes nothing. */
export function arrived(): void {
  if (done) return;
  done = true;
  let page = new URL(location.href), before: URL | undefined;
  try { before = new URL(document.referrer); } catch { /* typed, or opened from an app */ }
  const inside = before?.host === location.host;
  /* on a slow line people press before the first page can keep anything; its address then comes along with the next one */
  if (inside && kept(FROM) === null) page = before!;
  const q = page.searchParams, { path } = pagePath(page.pathname), tag = ["utm_source", "utm_medium", "utm_campaign", "utm_content"].map((k) => q.get(k)).filter(Boolean).join(" / ");
  const by = tag || CLICKS.find(([k]) => q.has(k))?.[1] || (inside ? "" : before?.host);
  if (by || kept(FROM) === null) keep(FROM, [by, path.split("/").pop()].filter(Boolean).join(" / ").slice(0, 120));
  read(path);
}
export const cameFrom = (): string => kept(FROM) ?? "";
/** Whoever reads the page for pharmacies finds the form open on "pharmacy". They can still choose another. */
export function read(path: string): void { const b = BUYERS.find((x) => x.id === path); if (b) keep(KIND, b.as); }
export const reader = (): string => kept(KIND) ?? "";
/** Hospitals try samples first: a technical committee examines them before anything is bought. */
export const triesFirst = (kind: string): boolean => kind === "hospital" || kind === "public";
/** What an item starts as for this buyer: a sample for a hospital, a box for a pharmacy or a clinic, a carton for everyone else. */
export const startsAs = (kind: string, r: { per: number | null; unit: Unit }): Unit => (triesFirst(kind) ? "sample" : r.per && (kind === "pharmacy" || kind === "clinic") ? "box" : r.unit);
/** For useSyncExternalStore: the kind of buyer whose page was read does not change while a page is open. */
export const still = () => () => {};
