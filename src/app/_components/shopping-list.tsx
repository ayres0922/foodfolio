"use client";

import Link from "next/link";
import { useState } from "react";
import {
  addItem,
  clearDone,
  groupItems,
  removeGroup,
  removeItem,
  toggleItem,
  useShopping,
  type ShoppingItem,
} from "./shopping-store";

/** 採買清單：上面手動新增一項；下面依食譜分組，買好一樣勾一樣 */
export default function ShoppingList() {
  const items = useShopping();
  const [draft, setDraft] = useState("");
  const left = items.filter((i) => !i.done).length;
  const done = items.length - left;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addItem(draft);
    setDraft("");
  };

  return (
    <>
      {/* 手動新增 */}
      <form onSubmit={submit} className="mt-5 flex w-full gap-2 sm:max-w-md">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="新增一項，例如：雞蛋一盒"
          aria-label="新增採買項目"
          className="h-11 min-w-0 flex-1 rounded-full border border-ink/15 bg-cream px-5 text-sm tracking-[0.08em] outline-none transition-colors placeholder:text-ink/35 focus:border-terra"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="h-11 shrink-0 rounded-full bg-ai px-5 text-sm tracking-[0.15em] text-cream transition-opacity disabled:opacity-40"
        >
          加入
        </button>
      </form>

      {items.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-latte px-6 py-20 text-center">
          <p className="text-sm tracking-[0.2em] text-ink/65">清單是空的</p>
          <p className="mt-3 text-xs leading-6 tracking-[0.12em] text-ink/45">在食譜裡按「＋加入採買」，那道菜的食材就會出現在這裡。</p>
          <Link
            href="/app#recipes"
            className="mt-8 inline-block border-b border-ink/30 pb-0.5 text-xs tracking-[0.2em] text-ink/60 transition-colors hover:border-terra hover:text-terra"
          >
            去食譜挑一道菜 →
          </Link>
        </div>
      ) : (
        <>
          {/* 狀態列 */}
          <div className="mt-6 flex items-center justify-between gap-4 text-xs tracking-[0.15em] text-ink/55">
            <p>
              {left > 0 ? (
                <>
                  還有 <span className="font-bold text-terra">{left}</span> 樣沒買
                </>
              ) : (
                "全部買齊了"
              )}
            </p>
            {done > 0 && (
              <button type="button" onClick={clearDone} className="border-b border-ink/25 pb-0.5 transition-colors hover:border-terra hover:text-terra">
                清除已買（{done}）
              </button>
            )}
          </div>

          <div className="mt-4 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
            {groupItems(items).map((g) => (
              <Group key={g.recipe ?? "other"} recipe={g.recipe} name={g.name} items={g.items} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

function Group({ recipe, name, items }: { recipe: string | null; name: string; items: ShoppingItem[] }) {
  // 沒買的在上、買好的沉到下面
  const sorted = [...items.filter((i) => !i.done), ...items.filter((i) => i.done)];
  const done = items.filter((i) => i.done).length;

  return (
    <section className="rounded-2xl bg-cream px-5 pb-3 pt-4 shadow-[0_10px_28px_-20px_rgba(43,42,40,0.45)] ring-1 ring-ink/[0.06]">
      <header className="flex items-center gap-3 border-b border-ink/10 pb-3">
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-bold tracking-[0.12em]">
          {recipe ? (
            <Link href={`/recipes/${recipe}`} className="transition-colors hover:text-terra">
              {name}
            </Link>
          ) : (
            name
          )}
        </h2>
        <span className="text-[11px] tracking-[0.15em] text-ink/40">
          {done}/{items.length}
        </span>
        <button
          type="button"
          onClick={() => removeGroup(recipe)}
          aria-label={`刪除「${name}」的全部食材`}
          className="-mr-1.5 flex h-8 w-8 items-center justify-center rounded-full text-ink/35 transition-colors hover:bg-ink/[0.05] hover:text-terra"
        >
          <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5">
            <path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <ul>
        {sorted.map((item) => (
          <li key={item.id} className="group/item flex items-center gap-1 border-b border-dashed border-ink/10 last:border-0">
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={item.done}
              className="flex min-w-0 flex-1 items-center gap-3 py-3 text-left"
            >
              <span
                className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                  item.done ? "border-terra bg-terra text-white" : "border-ink/30 bg-background"
                }`}
              >
                {item.done && (
                  <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3">
                    <path d="m2.5 6 2.3 2.3L9.5 3.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className={`text-sm tracking-[0.08em] ${item.done ? "text-ink/35 line-through" : "text-ink/80"}`}>{item.text}</span>
            </button>
            {/* 單項刪除：電腦 hover 才出現，手機一直顯示 */}
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              aria-label={`刪除「${item.text}」`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/30 transition-colors hover:text-terra lg:opacity-0 lg:group-hover/item:opacity-100 lg:focus-visible:opacity-100"
            >
              <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3">
                <path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
