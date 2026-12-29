"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { href, type Lang } from "@/lib/i18n";
import { isPage } from "@/lib/pages";

/** Price lists already sent out link to /products#right-pro. Each product has a page of its own now, so those links go straight to it. */
export function OldAnchors({ lang }: { lang: Lang }) {
  const router = useRouter();
  useEffect(() => { const path = `products/${location.hash.slice(1)}`; if (location.hash && isPage(path)) router.replace(href(path, lang)); }, [router, lang]);
  return null;
}
