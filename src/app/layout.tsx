import type { Metadata, Viewport } from "next";
import { Noto_Sans_TC } from "next/font/google";
import ServiceWorker from "./_components/service-worker";
import "./globals.css";

// 黑體：思源黑體（Noto Sans TC）
const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  weight: ["300", "400", "500", "700"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: "食序｜我的食譜收藏",
  description: "食序：收藏每一道想再做一次的料理，把日常的味道整理成有序的食譜本。",
  applicationName: "食序",
  // iOS：加到主畫面後以獨立視窗開啟；狀態列用預設（不壓在內容上，版面不變）
  appleWebApp: { capable: true, title: "食序", statusBarStyle: "default" },
  // 避免 iOS 把食譜裡的數字（如 800ml、170°C）自動變成電話連結
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  // 瀏覽器網址列／狀態列的顏色，跟網站底色一致
  themeColor: "#f8f7f4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant" className={`${notoSansTC.variable} h-full antialiased`}>
      {/* 有側欄的頁面（食譜本）：電腦版左邊讓出側欄寬度、手機版底部讓出導覽列高度；landing page 沒有側欄，不留白 */}
      <body className="min-h-full flex flex-col has-[[data-shell]]:pb-[calc(4rem+env(safe-area-inset-bottom))] lg:has-[[data-shell]]:pb-0 lg:has-[[data-shell]]:pl-64 xl:has-[[data-shell]]:pl-72">
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
