import type { L } from "./data";

/** Arabic is the site's root; English lives under /en. */
export type Lang = "ar" | "en";
export const LANGS: Lang[] = ["ar", "en"];

export interface I18n {
  lang: Lang;
  other: Lang;
  ar: boolean;
  dir: "rtl" | "ltr";
  /** Pick the string for this page's language. */
  t: (en: string, ar: string) => string;
  /** Pick from a [English, Arabic] pair. */
  tt: (pair: L) => string;
  /** A page path ("services/supply#request", "" for home) as a link in this language or another. */
  link: (path: string, lang?: Lang) => string;
}

/** "services/supply#request" -> "/services/supply#request" (ar) or "/en/services/supply#request" (en). */
export function href(path: string, lang: Lang): string {
  const [p, hash] = path.split("#");
  const base = lang === "ar" ? "" : "/en";
  const url = (base + (p ? "/" + p : "")) || "/";
  return hash ? `${url}#${hash}` : url;
}

export function i18n(lang: Lang): I18n {
  const ar = lang === "ar";
  return {
    lang,
    other: ar ? "en" : "ar",
    ar,
    dir: ar ? "rtl" : "ltr",
    t: (en, arText) => (ar ? arText : en),
    tt: (pair) => (ar ? pair[1] : pair[0]),
    link: (path, l = lang) => href(path, l),
  };
}

/** The page path ("services/supply", "" for home) of a URL path, in either language. */
export function pagePath(pathname: string): { lang: Lang; path: string } {
  const clean = pathname.replace(/\/+$/, "");
  if (clean === "/en" || clean.startsWith("/en/")) return { lang: "en", path: clean.slice(4) };
  return { lang: "ar", path: clean.replace(/^\//, "") };
}

/** Link that adds one item ("right-pro:10x18", several joined by commas) to the supply request form. */
export const addHref = (lang: Lang, id: string) => href(`services/supply?add=${id}#request`, lang);

/** Numbers as printed on our cartons and price lists: 1,350 (Western digits, comma thousands). */
export const fmt = (n: number) => n.toLocaleString("en-US");
