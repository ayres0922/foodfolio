import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant" className={`${notoSansTC.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
