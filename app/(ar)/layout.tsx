import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { Chrome, THEME_SCRIPT } from "@/components/Chrome";
import { siteMetadata, siteViewport } from "@/lib/seo";
import "../styles/fonts.css";
import "../styles/site.css";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

/** Arabic pages (the site's root). */
export default function ArabicLayout({ children }: { children: ReactNode }) {
  preload("/assets/fonts/alexandria-arabic-600-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "" });
  return (
    <html lang="ar" dir="rtl" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Chrome lang="ar">{children}</Chrome>
      </body>
    </html>
  );
}
