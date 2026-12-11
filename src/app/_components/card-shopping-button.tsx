"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { addRecipe, removeGroup, useShopping } from "./shopping-store";

/**
 * 食譜卡片菜名右邊的「加入採買」小按鈕：不用點進食譜就能把食材加進清單。
 * 再按一次會從清單移除；加入後底部跳出一個小提示，可以直接去看清單。
 */
export default function CardShoppingButton({ recipe }: { recipe: { slug: string; name: string; ingredients: string[] } }) {
  const added = useShopping().some((i) => i.recipe === recipe.slug);
  const [toast, setToast] = useState<"added" | "removed" | null>(null);

  // 提示 2.5 秒後自動消失
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const onClick = () => {
    if (added) {
      removeGroup(recipe.slug);
      setToast("removed");
    } else {
      addRecipe(recipe);
      setToast("added");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={added}
        aria-label={added ? `從採買清單移除「${recipe.name}」` : `把「${recipe.name}」的食材加入採買清單`}
        title={added ? "已在採買清單（再按一次移除）" : "加入採買清單"}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors lg:h-9 lg:w-9 ${
          added ? "bg-terra text-white" : "text-ink/55 ring-1 ring-ink/15 hover:text-terra hover:ring-terra/60"
        }`}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]">
          <path
            d="M3 4.5h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.4-1.1L20.5 8H6.1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="19.5" r="1.3" fill="currentColor" />
          <circle cx="17" cy="19.5" r="1.3" fill="currentColor" />
          {/* 還沒加：推車上一個小加號；加了：小勾 */}
          <path
            d={added ? "m10.5 11 2 2 3.5-4" : "M13.3 8.8v4.4M11.1 11h4.4"}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {toast && (
        <div
          role="status"
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex -translate-x-1/2 animate-[fade-in_0.2s_ease-out] items-center gap-4 whitespace-nowrap rounded-full bg-ink px-5 py-3 text-[13px] tracking-[0.12em] text-cream shadow-lg lg:bottom-8 lg:left-[calc(50%+8rem)] xl:left-[calc(50%+9rem)]"
        >
          {toast === "added" ? `已把「${recipe.name}」加入採買清單` : `已從採買清單移除「${recipe.name}」`}
          {toast === "added" && (
            <Link href="/shopping" className="font-medium text-terra hover:underline">
              查看 →
            </Link>
          )}
        </div>
      )}
    </>
  );
}
