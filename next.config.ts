import type { NextConfig } from "next";
import WIDTHS from "./lib/image-widths.json";

/**
 * The site is exported as plain files (out/) and served by Cloudflare: nothing runs on a server.
 * Old addresses are redirected by out/_redirects, and out/404.html and out/en/404.html answer unknown ones
 * (both made by scripts/finish-export.mjs).
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    /* photos are resized at build time (scripts/pictures.mjs), so phones still get small files */
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: WIDTHS.devices,
    imageSizes: WIDTHS.images,
    qualities: [WIDTHS.quality],
  },
  poweredByHeader: false,
};

export default nextConfig;
