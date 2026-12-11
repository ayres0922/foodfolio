"use client";

import { useEffect, useRef, useState } from "react";
import RecipeCard from "./recipe-card";
import { SearchBox } from "./search";
import { SectionHeading } from "./ui";
import { categories, recipes, type Recipe } from "@/data/recipes";

const pad = (n: number) => String(n).padStart(2, "0");

/** 每頁顯示幾行；一頁的數量 = 欄數 × 行數 */
const ROWS_PER_PAGE = 4;

/** 跟著格線的欄數走：手機 2 欄、md 3 欄、lg 4 欄 */
function useColumns() {
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const md = window.matchMedia("(min-width: 768px)");
    const update = () => setCols(lg.matches ? 4 : md.matches ? 3 : 2);
    update();
    lg.addEventListener("change", update);
    md.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      md.removeEventListener("change", update);
    };
  }, []);
  return cols;
}

/** 「#吐司」只比對標籤；一般關鍵字比對名稱、說明、標籤與食材 */
function matches(r: Recipe, keyword: string) {
  if (keyword === "") return true;
  if (keyword.startsWith("#")) {
    const tag = keyword.slice(1).trim();
    return tag === "" || r.tags.some((t) => t.includes(tag));
  }
  return (
    r.name.includes(keyword) ||
    r.note.includes(keyword) ||
    r.tags.some((t) => t.includes(keyword)) ||
    r.ingredients.some((i) => i.includes(keyword))
  );
}

export default function RecipeGrid() {
  const [category, setCategoryState] = useState("全部");
  const [query, setQueryState] = useState("");
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cols = useColumns();

  // 換分類或搜尋時回到第一頁
  const setQuery = (q: string) => {
    setQueryState(q);
    setPage(1);
  };
  const setCategory = (c: string) => {
    setCategoryState(c);
    setPage(1);
  };

  const keyword = query.trim();
  const visible = recipes.filter(
    (r) => (category === "全部" || r.category === category) && matches(r, keyword),
  );

  const perPage = cols * ROWS_PER_PAGE;
  const pageCount = Math.max(1, Math.ceil(visible.length / perPage));
  const current = Math.min(page, pageCount); // 視窗變寬、頁數變少時不會停在空白頁
  const pageItems = visible.slice((current - 1) * perPage, current * perPage);

  const goToPage = (p: number) => {
    setPage(p);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const countOf = (c: string) =>
    c === "全部" ? recipes.length : recipes.filter((r) => r.category === c).length;
  // 目前搜尋的是否剛好是某個標籤（用來標示卡片上被選中的標籤）
  const activeTag = keyword.startsWith("#") ? keyword.slice(1) : null;
  const filtered = category !== "全部" || keyword !== "";

  const showAll = () => {
    setCategory("全部");
    setQuery("");
  };

  // 點卡片上的標籤：放進搜尋框並捲回列表開頭；再點一次則取消
  const searchTagFromCard = (tag: string) => {
    setQuery(activeTag === tag ? "" : `#${tag}`);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={sectionRef} className="scroll-mt-4">
      <SectionHeading title="食譜" en="RECIPES" />

      <SearchBox query={query} setQuery={setQuery} className="mt-5 w-full sm:max-w-md" />

      {/* 大分類：手機一排四個、等寬；平板以上照字的長度排，放不下就換行 */}
      <div
        className="mt-4 grid grid-cols-4 gap-2 sm:flex sm:flex-wrap"
        role="group"
        aria-label="依分類瀏覽"
      >
        {categories.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={active}
              className={`shrink-0 whitespace-nowrap rounded-full border px-1 py-1.5 text-[13px] tracking-[0.1em] transition-colors sm:px-4 sm:tracking-[0.15em] ${
                active
                  ? "border-terra bg-terra text-white"
                  : "border-ink/15 bg-cream text-ink/65 hover:border-terra hover:text-terra"
              }`}
            >
              {c}
              <span className={`ml-1 text-[10px] sm:ml-1.5 ${active ? "text-white/75" : "text-ink/35"}`}>
                {pad(countOf(c))}
              </span>
            </button>
          );
        })}
      </div>

      {filtered && (
        <p role="status" className="mt-4 text-[12px] tracking-[0.2em] text-ink/50">
          {keyword && <span className="mr-2 text-ink/70">「{keyword}」</span>}
          找到 {visible.length} 道
          <button
            type="button"
            onClick={showAll}
            className="ml-3 border-b border-ink/30 text-ink/60 hover:border-terra hover:text-terra"
          >
            清除篩選
          </button>
        </p>
      )}

      {visible.length > 0 ? (
        <>
          <div
            ref={gridRef}
            className="mt-5 grid scroll-mt-8 grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:mt-6 lg:grid-cols-4 lg:gap-5"
          >
            {pageItems.map((recipe, i) => (
              <RecipeCard
                key={recipe.slug}
                recipe={recipe}
                eager={current === 1 && i < 4}
                onTagClick={searchTagFromCard}
                activeTag={activeTag}
              />
            ))}
          </div>

          {pageCount > 1 && <Pagination current={current} count={pageCount} onChange={goToPage} />}
        </>
      ) : (
        <p className="py-28 text-center tracking-[0.3em] text-ink/40">沒有相符的食譜。</p>
      )}
    </div>
  );
}

/** 換頁：‹ 01 02 03 › */
function Pagination({ current, count, onChange }: { current: number; count: number; onChange: (p: number) => void }) {
  const arrow = "flex h-9 w-9 items-center justify-center rounded-full text-ink/55 transition-colors hover:text-terra disabled:pointer-events-none disabled:opacity-25";
  return (
    <nav aria-label="食譜換頁" className="mt-12 flex items-center justify-center gap-2">
      <button type="button" className={arrow} onClick={() => onChange(current - 1)} disabled={current === 1} aria-label="上一頁">
        <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4">
          <path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {Array.from({ length: count }, (_, i) => i + 1).map((p) => {
        const active = p === current;
        return (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-current={active ? "page" : undefined}
            aria-label={`第 ${p} 頁`}
            className={`h-9 min-w-9 rounded-full px-2 text-xs tracking-[0.1em] transition-colors ${
              active ? "bg-terra text-white" : "text-ink/60 hover:text-terra"
            }`}
          >
            {pad(p)}
          </button>
        );
      })}
      <button type="button" className={arrow} onClick={() => onChange(current + 1)} disabled={current === count} aria-label="下一頁">
        <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4">
          <path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </nav>
  );
}
