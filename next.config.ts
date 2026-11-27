import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 * The site is served from https://akkuu1810.github.io/Portfolio, so every
 * route and asset lives under the /Portfolio base path.
 */
const basePath = "/Portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
