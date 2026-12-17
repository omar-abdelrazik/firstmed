import type { NextConfig } from "next";
import { SITE_URL } from "./lib/data";
import { PAGES } from "./lib/pages";

/** The site's earlier addresses on Vercel: every visitor, with the same path, goes to the group's own domain. */
const OLD_HOSTS = ["3ma-medical.vercel.app", "firstmed.vercel.app"];

/** Addresses of the old static site (".html", and Arabic under /ar), sent to the same page here. */
const oldAddresses = PAGES.flatMap(({ path }) => {
  const file = (path === "" ? "index" : path === "services" ? "services/index" : path) + ".html";
  return [
    { source: `/${file}`, destination: `/${path}`, permanent: true },
    { source: `/en/${file}`, destination: path ? `/en/${path}` : "/en", permanent: true },
  ];
});

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...OLD_HOSTS.map((host) => ({
        source: "/:path*", has: [{ type: "host" as const, value: host }], destination: `${SITE_URL}/:path*`, permanent: true,
      })),
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/:path*", destination: "/:path*", permanent: true },
      ...oldAddresses,
    ];
  },
  images: {
    /* small set of widths and a long cache: few image transformations, phones still get small files */
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 256, 384],
    qualities: [85],
    minimumCacheTTL: 2678400,
  },
  poweredByHeader: false,
};

export default nextConfig;
