"use client";

import { useState } from "react";
import { allTags } from "@/data/recipes";

const tags = allTags();

/** 食譜列表上方的圓角搜尋框＋聚焦時浮出的標籤建議（關鍵字由食譜列表保管） */
export function SearchBox({
  query,
  setQuery,
  className = "",
}: {
  query: string;
  setQuery: (q: string) => void;
  className?: string;
}) {
  const [focused, setFocused] = useState(false);

  const keyword = query.trim();
  const activeTag = keyword.startsWith("#") ? keyword.slice(1) : null;
  const typed = keyword.replace(/^#/, "");
  const suggestions = tags
    .filter(({ tag }) => tag !== activeTag && (typed === "" || tag.includes(typed)))
    .slice(0, 8);

  return (
    <div className={`relative ${className}`}>
      <form
        role="search"
        // 結果已經即時顯示在下方，按 Enter 只收起鍵盤
        onSubmit={(e) => {
          e.preventDefault();
          (document.activeElement as HTMLElement | null)?.blur();
        }}
      >
        <label>
          <span className="sr-only">搜尋</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="搜尋料理、食材或 #標籤"
            className="h-11 w-full rounded-full border border-ink/15 bg-cream/70 pl-11 pr-4 text-[13px] tracking-[0.12em] outline-none transition-colors placeholder:text-ink/35 focus:border-ink/40 focus:bg-cream"
          />
        </label>
      </form>
      <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45">
        <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* 標籤建議：只在輸入時浮出 */}
      {focused && suggestions.length > 0 && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 rounded-2xl bg-cream px-5 py-4 text-left shadow-[0_16px_32px_-18px_rgba(43,42,40,0.45)] ring-1 ring-ink/5">
          <p className="text-[10px] tracking-[0.3em] text-ink/35">標籤</p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-xs tracking-[0.05em] text-ink/60">
            {suggestions.map(({ tag, count }) => (
              <button
                key={tag}
                type="button"
                // 用 mousedown 搶在輸入框失焦之前觸發
                onMouseDown={(e) => {
                  e.preventDefault();
                  setQuery(`#${tag}`);
                }}
                className="transition-colors hover:text-terra"
              >
                #{tag}
                <span className="ml-0.5 text-[10px] text-ink/30">{count}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
