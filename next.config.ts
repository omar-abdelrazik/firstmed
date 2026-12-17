import type { NextConfig } from "next";
import { PAGES } from "./lib/pages";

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
