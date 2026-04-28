import type { NextConfig } from "next";

const repoName = process.env.NEXT_PUBLIC_REPO_NAME ?? "CureboundDedupe";
const isProd = process.env.NODE_ENV === "production";

const basePath = isProd ? `/${repoName}` : undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  images: { unoptimized: true },
};

export default nextConfig;
