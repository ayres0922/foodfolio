"use client";

import { useSyncExternalStore } from "react";

/**
 * 採買清單的資料：先存在這台裝置的瀏覽器（localStorage），之後做了登入再改存到帳號。
 * 每一項記住它是哪道食譜的（recipe 是食譜的 slug；手動加的是 null，歸在「其他」）。
 */
export type ShoppingItem = {
  id: string;
  text: string;
  done: boolean;
  recipe: string | null;
  /** 食譜名稱：存起來，之後食譜改名或刪掉，清單上也還看得懂 */
  recipeName: string | null;
};

const KEY = "foodfolio-v1:shopping";
const EMPTY: ShoppingItem[] = [];

let cache: ShoppingItem[] | null = null;
const listeners = new Set<() => void>();

function read(): ShoppingItem[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? (JSON.parse(raw) as ShoppingItem[]) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(items: ShoppingItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // 無痕模式或空間滿了：這次還是會顯示，只是不會存下來
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // 別的分頁改了清單，這裡也跟著更新
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** 讀取採買清單；伺服器端與第一次畫面先當作空清單 */
export function useShopping() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

/** 把一道食譜的食材全部加入；清單裡已經有的同名食材不會重複加。新加的食譜排在最上面 */
export function addRecipe(recipe: { slug: string; name: string; ingredients: string[] }) {
  const items = read();
  const existing = new Set(items.filter((i) => i.recipe === recipe.slug).map((i) => i.text));
  const added = recipe.ingredients
    .filter((text) => !existing.has(text))
    .map((text) => ({ id: newId(), text, done: false, recipe: recipe.slug, recipeName: recipe.name }));
  if (added.length === 0) return;
  const others = items.filter((i) => i.recipe !== recipe.slug);
  const same = items.filter((i) => i.recipe === recipe.slug);
  write([...same, ...added, ...others]);
}

/** 手動加一項（歸在「其他」） */
export function addItem(text: string) {
  const t = text.trim();
  if (!t) return;
  write([...read(), { id: newId(), text: t, done: false, recipe: null, recipeName: null }]);
}

export function toggleItem(id: string) {
  write(read().map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
}

export function removeItem(id: string) {
  write(read().filter((i) => i.id !== id));
}

/** 刪掉整道食譜的食材（recipe 為 null 時刪掉「其他」） */
export function removeGroup(recipe: string | null) {
  write(read().filter((i) => i.recipe !== recipe));
}

export function clearDone() {
  write(read().filter((i) => !i.done));
}

/** 依食譜分組：照清單順序；「其他」固定放最後 */
export function groupItems(items: ShoppingItem[]) {
  const groups: { recipe: string | null; name: string; items: ShoppingItem[] }[] = [];
  for (const item of items) {
    let g = groups.find((x) => x.recipe === item.recipe);
    if (!g) {
      g = { recipe: item.recipe, name: item.recipeName ?? "其他", items: [] };
      groups.push(g);
    }
    g.items.push(item);
  }
  return [...groups.filter((g) => g.recipe !== null), ...groups.filter((g) => g.recipe === null)];
}
