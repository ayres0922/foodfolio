"use client";

import { useEffect } from "react";

/**
 * 註冊 Service Worker（只在正式版）。
 * 開發模式下不註冊，並移除之前註冊過的，避免快取擋住即時更新。
 */
export default function ServiceWorker() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") {
      navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
      return;
    }
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
      // 註冊失敗不影響網站使用
    });
  }, []);
  return null;
}
