import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { Frame } from "@/components/Frame";
import { siteMetadata, siteViewport } from "@/lib/seo";
import "../styles/fonts.css";
import "../styles/site.css";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

/** English pages, under /en. */
export default function EnglishLayout({ children }: { children: ReactNode }) {
  preload("/assets/fonts/manrope-latin-wght-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "" });
  return <html lang="en" dir="ltr"><body><Frame lang="en">{children}</Frame></body></html>;
}
