import type { NextConfig } from "next";

/**
 * 開發時允許同一區網的手機／平板連線（例如 http://172.16.x.x:3000）。
 * 沒列入的位址，Next.js 會擋掉開發用的即時更新連線，手機頁面會每隔約 40 秒整頁重新載入，
 * 造成表單內容消失、選單關閉等狀況。只影響 next dev，正式環境不受影響。
 */
const privateLanOrigins = [
  "10.*.*.*",
  "192.168.*.*",
  ...Array.from({ length: 16 }, (_, i) => `172.${16 + i}.*.*`),
];

const nextConfig: NextConfig = {
  allowedDevOrigins: privateLanOrigins,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  // 單頁式網站：舊的分頁網址導向首頁對應區塊（/projects/[slug] 案例內頁不受影響）
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/services", destination: "/#services", permanent: false },
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
