import type { MetadataRoute } from "next";

/** PWA 設定：讓網站可以安裝／加到主畫面，並以獨立視窗（像 App 一樣）開啟 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "食序｜我的食譜收藏",
    short_name: "食序",
    description: "食序：收藏每一道想再做一次的料理，把日常的味道整理成有序的食譜本。",
    lang: "zh-Hant",
    dir: "ltr",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    // 跟網站底色一致：開啟時的啟動畫面、狀態列都是米白色
    background_color: "#f8f7f4",
    theme_color: "#f8f7f4",
    categories: ["food", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      // Android 會把圖示裁成圓形或圓角方形，這張的 Logo 留了安全邊距
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
