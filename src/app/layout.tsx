import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, IBM_Plex_Sans, Noto_Sans_TC } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WeldingSparks } from "@/components/interactive/WeldingSparks";
import { SmoothScroll } from "@/components/interactive/SmoothScroll";
import { site } from "@/content/site";
import "./globals.css";

/*
 * 字型組合（避開常見模板的 Inter）：
 *  - IBM Plex Sans：內文英數，帶工程製圖感
 *  - Barlow Condensed：大標英數，窄體、像工地標示與鋼構銘牌
 *  - IBM Plex Mono：小標籤，呼應圖面標題欄
 *  - Noto Sans TC：中文（各組合的中文後備）
 */
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const notoTC = Noto_Sans_TC({
  variable: "--font-noto-tc",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: `${site.nameZh}｜鋁格柵・鋁包板・金屬欄杆・採光罩`,
    template: `%s｜${site.nameZh}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#E9E7E1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW" className={`${plexSans.variable} ${barlow.variable} ${plexMono.variable} ${notoTC.variable}`} suppressHydrationWarning>
      <head>
        {/* 標記 JS 可用：遮罩揭露與時間軸的初始狀態只在 JS 可用時套用 */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-svh bg-paper font-sans text-ink">
        <a
          href="#main"
          className="sr-only bg-ink px-4 py-2 text-sm text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          跳至主要內容
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WeldingSparks />
        <SmoothScroll />
      </body>
    </html>
  );
}
