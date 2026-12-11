"use client";

import Link from "next/link";
import { addRecipe, useShopping } from "./shopping-store";

/** 食譜內頁的「加入採買」：一次加入全部食材；加過之後改成「已加入・看清單」 */
export default function AddToShopping({ recipe }: { recipe: { slug: string; name: string; ingredients: string[] } }) {
  const items = useShopping();
  const added = items.some((i) => i.recipe === recipe.slug);

  if (added) {
    return (
      <Link
        href="/shopping"
        className="group inline-flex items-center gap-1.5 pb-0.5 text-xs tracking-[0.15em] text-terra transition-colors hover:text-ink"
      >
        <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5">
          <path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        已加入・看清單
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => addRecipe(recipe)}
      className="inline-flex items-center gap-1.5 pb-0.5 text-xs tracking-[0.15em] text-ink/60 transition-colors hover:text-terra"
    >
      <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5">
        <path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      加入採買
    </button>
  );
}
