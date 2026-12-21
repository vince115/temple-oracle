import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 靜態匯出到 out/，部署在 Cloudflare Pages（沒有圖片最佳化伺服器）
  output: "export",
  images: { unoptimized: true },
  reactCompiler: true,
};

export default nextConfig;
