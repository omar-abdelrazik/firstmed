/** Every page of the site, in both languages: Arabic at /<path>, English at /en/<path>. */
export const PAGES = [
  { path: "" },
  { path: "products" },
  { path: "products/right-pro" },
  { path: "products/pads" },
  { path: "products/eye-pad" },
  { path: "products/swab" },
  { path: "products/fabric-roll" },
  { path: "manufacturing" },
  { path: "about" },
  { path: "services" },
  { path: "supply" },
  { path: "hospitals" },
  { path: "clinics" },
  { path: "pharmacies" },
  { path: "tenders" },
  { path: "traders" },
  { path: "services/supply" },
  { path: "services/import" },
  { path: "services/export" },
  { path: "services/oem" },
  { path: "faq" },
  { path: "contact" },
  { path: "privacy" },
] as const;

/** Pages that moved, and where they are now. finish-export.mjs writes the redirects. */
export const MOVED = [
  { from: "services/enterprises", to: "supply" },
  { from: "services/government", to: "tenders" },
  { from: "services/partners", to: "traders" },
] as const;

export type PagePath = (typeof PAGES)[number]["path"];
export const isPage = (path: string): boolean => PAGES.some((p) => p.path === path);

/** Pages built around the order form have the order's own bar at the bottom of a phone, so the tabs step aside. */
export const hasTabs = (path: string): boolean => path !== "services/supply" && path !== "services/export";
