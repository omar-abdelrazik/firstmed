"use client";
import { useSyncExternalStore } from "react";
import type { Unit } from "./words";

/**
 * What the visitor has chosen so far: "Your request". It lives on this device only, so a size added on a product page
 * is still there on the order page, and tomorrow. It is emptied once the order is sent. No personal detail is ever kept here.
 */
export interface Basket { items: Record<string, { n: number; u: Unit }>; other: string; prices: boolean }
const EMPTY: Basket = { items: {}, other: "", prices: false };
const KEY = "3ma-request";
export const MOST = 99_999;

let now: Basket = EMPTY, read = false;
const listeners = new Set<() => void>();

function load() {
  if (read) return;
  read = true;
  try {
    const was = JSON.parse(localStorage.getItem(KEY) ?? "null") as Basket | null;
    if (was && typeof was.items === "object") {
      const items = Object.fromEntries(Object.entries(was.items).filter(([, x]) => Number.isInteger(x?.n) && x.n > 0 && x.n <= MOST));
      now = { items, other: String(was.other ?? ""), prices: !!was.prices };
    }
  } catch { /* private windows may keep nothing */ }
}
function set(next: Basket) {
  now = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* the page still works, it only forgets */ }
  listeners.forEach((f) => f());
}
const subscribe = (f: () => void) => {
  listeners.add(f);
  /* a second tab of the site shows the same request */
  const other = (e: StorageEvent) => { if (e.key === KEY) { read = false; now = EMPTY; load(); f(); } };
  window.addEventListener("storage", other);
  return () => { listeners.delete(f); window.removeEventListener("storage", other); };
};

export const useBasket = (): Basket => useSyncExternalStore(subscribe, () => { load(); return now; }, () => EMPTY);
export const basket = {
  put(id: string, n: number, u: Unit) {
    load();
    const items = { ...now.items };
    if (n > 0) items[id] = { n: Math.min(Math.floor(n), MOST), u }; else delete items[id];
    set({ ...now, items });
  },
  /** Items named in a link ("?add=right-pro:10x18"): added once, never over a quantity already chosen. */
  add(list: { id: string; u: Unit }[]) {
    load();
    const items = { ...now.items };
    for (const x of list) items[x.id] ??= { n: 1, u: x.u };
    set({ ...now, items });
  },
  other(text: string) { load(); set({ ...now, other: text }); },
  prices(on: boolean) { load(); set({ ...now, prices: on }); },
  clear() { set(EMPTY); },
};
