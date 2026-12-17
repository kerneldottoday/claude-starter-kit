import type { NextConfig } from "next";

/** Static export: plain HTML/JS files, no server, no cookies. */
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  /** Each language has its own <html lang>, so there is no single layout for the 404: app/global-not-found.tsx is a page of its own. */
  experimental: { globalNotFound: true },
};

export default config;
