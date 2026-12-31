import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";
const repoName = "pandalingo-ir";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(isProduction
    ? {
        basePath: process.env.GITHUB_ACTIONS ? `/${repoName}` : "",
        assetPrefix: process.env.GITHUB_ACTIONS ? `/${repoName}/` : "",
      }
    : {}),
};

export default nextConfig;
