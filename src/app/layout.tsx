import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_TC } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WeldingSparks } from "@/components/interactive/WeldingSparks";
import { SmoothScroll } from "@/components/interactive/SmoothScroll";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
    <html lang="zh-Hant-TW" className={`${inter.variable} ${notoTC.variable}`} suppressHydrationWarning>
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
