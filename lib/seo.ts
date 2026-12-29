import type { Metadata, Viewport } from "next";
import { BRAND, CONTACT, EXPORT, REGIONS, SITE_URL, SOCIAL } from "./data";
import { href, type Lang } from "./i18n";

export interface PageMeta { title: string; description: string }

const OG_IMAGE = "/assets/img/brand/og-image.png";

/** Shared by both languages' root layouts. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/assets/img/brand/3ma-mark.svg", type: "image/svg+xml" },
      { url: "/assets/img/brand/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/assets/img/brand/apple-touch-icon.png",
  },
};

export const siteViewport: Viewport = { themeColor: "#F5F8F6" };

/** Title, description, canonical address, the other language, and the link preview for one page. */
export function pageMetadata(lang: Lang, path: string, { title, description }: PageMeta): Metadata {
  const ar = lang === "ar";
  return {
    title,
    description,
    alternates: {
      canonical: href(path, lang),
      languages: { en: href(path, "en"), ar: href(path, "ar"), "x-default": href(path, "ar") },
    },
    openGraph: {
      type: "website",
      siteName: ar ? BRAND.name[1] : BRAND.name[0],
      title,
      description,
      url: href(path, lang),
      locale: ar ? "ar_EG" : "en_US",
      images: [{
        url: OG_IMAGE, secureUrl: SITE_URL + OG_IMAGE, type: "image/png", width: 1200, height: 630,
        alt: ar ? "شعار مجموعة 3MA للمستلزمات الطبية" : "3MA Medical Supplies Group logo",
      }],
    },
    twitter: { card: "summary_large_image", images: [OG_IMAGE] },
  };
}

/** Structured data for search engines: the company and its sales contacts. */
export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND.name[0],
  alternateName: [BRAND.name[1], "3MA"],
  url: SITE_URL + "/",
  logo: SITE_URL + "/assets/img/brand/3ma-logo.png",
  foundingDate: BRAND.founded,
  sameAs: SOCIAL.map((x) => x.url),
  identifier: { "@type": "PropertyValue", name: "Commercial Register, Egypt", value: "42989" },
  address: { "@type": "PostalAddress", addressLocality: "6th of October City", addressRegion: "Giza", addressCountry: "EG" },
  ...(CONTACT.email ? { email: CONTACT.email } : {}),
  contactPoint: [
    ...REGIONS.map((r) => ({
      "@type": "ContactPoint", contactType: "sales", areaServed: "EG", name: r.name[0],
      telephone: r.tel, availableLanguage: ["Arabic", "English"],
    })),
    { "@type": "ContactPoint", contactType: "export", telephone: EXPORT.lines[0].tel, availableLanguage: ["Arabic", "English"] },
  ],
});
