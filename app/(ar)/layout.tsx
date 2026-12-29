import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { Frame } from "@/components/Frame";
import { siteMetadata, siteViewport } from "@/lib/seo";
import "../styles/fonts.css";
import "../styles/site.css";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

/** Arabic pages (the site's root). */
export default function ArabicLayout({ children }: { children: ReactNode }) {
  preload("/assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "" });
  return <html lang="ar" dir="rtl"><body><Frame lang="ar">{children}</Frame></body></html>;
}
