import type { NextConfig } from "next";

/** Static export: plain HTML/JS files, no server, no cookies. */
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default config;
