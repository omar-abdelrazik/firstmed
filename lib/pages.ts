/** Every page of the site, in both languages: Arabic at /<path>, English at /en/<path>. */
export const PAGES = [
  { path: "", nav: "home" },
  { path: "products", nav: "products" },
  { path: "manufacturing", nav: "manufacturing" },
  { path: "about", nav: "about" },
  { path: "services", nav: "services" },
  { path: "services/enterprises", nav: "services" },
  { path: "services/government", nav: "services" },
  { path: "services/partners", nav: "services" },
  { path: "services/supply", nav: "supply" },
  { path: "services/import", nav: "import" },
  { path: "services/export", nav: "export" },
  { path: "services/oem", nav: "services" },
  { path: "faq", nav: "faq" },
  { path: "contact", nav: "contact" },
] as const;

export type PagePath = (typeof PAGES)[number]["path"];

/** Which menu item a page lights up. */
export const navOf = (path: string): string | undefined => PAGES.find((p) => p.path === path)?.nav;

/** The contact page is itself the contact band, so it has none. */
export const hasCtaBand = (path: string) => path !== "contact";

/** Pages built around a request form keep their own buttons in view: no quick-actions dock. */
export const hasDock = (path: string) => path !== "services/supply" && path !== "services/export";
