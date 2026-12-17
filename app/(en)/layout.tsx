import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { Chrome, THEME_SCRIPT } from "@/components/Chrome";
import { siteMetadata, siteViewport } from "@/lib/seo";
import "../styles/fonts.css";
import "../styles/site.css";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

/** English pages, under /en. */
export default function EnglishLayout({ children }: { children: ReactNode }) {
  preload("/assets/fonts/alexandria-latin-600-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "" });
  return (
    <html lang="en" dir="ltr" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Chrome lang="en">{children}</Chrome>
      </body>
    </html>
  );
}
