/*
 * 食序 Service Worker
 * - 頁面：先抓網路（內容永遠是最新的），沒網路時用看過的版本，再不行顯示離線頁
 * - /_next/static：檔名含版本雜湊，直接用快取
 * - 照片與圖示：先顯示快取，背景再更新
 * 修改這個檔案的快取策略時，記得把 VERSION 加一，舊快取才會被清掉。
 */
const VERSION = "v1";
const PAGES = `foodfolio-v1-pages-${VERSION}`;
const STATIC = `foodfolio-v1-static-${VERSION}`;
const IMAGES = `foodfolio-v1-images-${VERSION}`;
const OFFLINE_URL = "/offline";

const PRECACHE = [OFFLINE_URL, "/logo.png", "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  const keep = [PAGES, STATIC, IMAGES];
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/** 快取最多保留幾筆，超過就刪最舊的，避免佔用手機空間 */
async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

async function networkFirstPage(request) {
  const cache = await caches.open(PAGES);
  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone()).then(() => trim(PAGES, 40));
    }
    return response;
  } catch {
    return (
      (await cache.match(request, { ignoreSearch: true })) ||
      (await cache.match(OFFLINE_URL)) ||
      Response.error()
    );
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(IMAGES);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone()).then(() => trim(IMAGES, 120));
      return response;
    })
    .catch(() => cached);
  return cached || network;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(request));
    return;
  }
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request));
    return;
  }
  if (
    url.pathname.startsWith("/_next/image") ||
    /^\/(recipes|journal|icons)\/.+\.(png|jpe?g|webp|avif)$/.test(url.pathname) ||
    /^\/(logo|logo-light)\.png$/.test(url.pathname)
  ) {
    event.respondWith(staleWhileRevalidate(request));
  }
  // 其他請求（頁面資料、API 等）照常走網路
});
