"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { href, pagePath, type Lang } from "@/lib/i18n";
import { navOf } from "@/lib/pages";

/** The same page in the other language (its home page, for an address that does not exist). */
export function LangLink({ lang, className, label = false, children }: { lang: Lang; className?: string; label?: boolean; children: ReactNode }) {
  const other: Lang = lang === "ar" ? "en" : "ar";
  const { path } = pagePath(usePathname());
  const to = navOf(path) !== undefined ? href(path, other) : href("", other);
  return (
    <a className={className} href={to} hrefLang={other} lang={other} aria-label={label ? (other === "en" ? "English" : "العربية") : undefined}>
      {children}
    </a>
  );
}
