import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/data";
import { href, LANGS } from "@/lib/i18n";
import { PAGES } from "@/lib/pages";

export const dynamic = "force-static";

/** Every page in both languages, each pointing to its other language. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string, lang: (typeof LANGS)[number]) => SITE_URL + href(path, lang);
  return PAGES.flatMap(({ path }) => (["en", "ar"] as const).map((lang) => ({
    url: url(path, lang),
    alternates: { languages: { en: url(path, "en"), ar: url(path, "ar") } },
  })));
}
