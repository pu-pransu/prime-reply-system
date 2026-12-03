import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds plain files for GitHub Pages (mock version only).
// BASE_PATH is the Pages sub-path, e.g. /prime-reply-system.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isStatic
    ? { output: "export", trailingSlash: true, basePath: process.env.BASE_PATH || "", images: { unoptimized: true } }
    : { output: "standalone" }),
};

export default nextConfig;
