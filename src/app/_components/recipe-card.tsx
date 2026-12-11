import Image from "next/image";
import Link from "next/link";
import CardShoppingButton from "./card-shopping-button";
import type { Recipe } from "@/data/recipes";

const MAX_TAGS = 3;

/**
 * 食譜卡片：照片（左上角疊分類）→ 菜名 → 標籤
 * 傳入 onTagClick 時，點標籤會直接搜尋；否則連到該標籤的頁面
 */
export default function RecipeCard({
  recipe,
  eager = false,
  onTagClick,
  activeTag,
}: {
  recipe: Recipe;
  eager?: boolean;
  onTagClick?: (tag: string) => void;
  activeTag?: string | null;
}) {
  const href = `/recipes/${recipe.slug}`;
  // 透明底＋細框線；被選中時框線與文字變橘色
  const tagClass = (t: string) =>
    `inline-flex h-6 items-center rounded-full border bg-transparent px-2.5 leading-none transition-colors hover:border-terra hover:text-terra ${
      activeTag === t ? "border-terra text-terra" : "border-ink/20"
    }`;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-cream shadow-[0_10px_28px_-20px_rgba(43,42,40,0.45)] ring-1 ring-ink/[0.06]">
      {/* hover 效果只綁在照片＋菜名上，滑到標籤時不會觸發 */}
      <div className="group">
        {/* 照片連結：跟菜名連到同一頁，鍵盤和螢幕閱讀器只走菜名那個連結 */}
        <Link href={href} tabIndex={-1} aria-hidden className="block">
          <div
            className="relative aspect-[3/2] overflow-hidden lg:aspect-[4/3]"
            style={{ backgroundColor: recipe.tone }}
          >
            <Image
              src={recipe.photo}
              alt={recipe.name}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="(min-width: 1024px) 22vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* 分類：疊在照片左上角，卡片少一行、比較短 */}
            <span className="absolute left-2.5 top-2.5 rounded-full bg-cream/90 px-2.5 py-1 text-[11px] leading-none tracking-[0.15em] text-terra backdrop-blur-sm lg:left-3 lg:top-3 lg:text-xs">
              {recipe.category}
            </span>
          </div>
        </Link>
        {/* 菜名＋右邊的「加入採買」小按鈕（按鈕在連結外面，按了不會跳進食譜） */}
        <div className="flex items-center gap-2 pl-3 pr-2 pt-2.5 lg:pl-4 lg:pr-3 lg:pt-3">
          <h3 className="min-w-0 flex-1 truncate text-[15px] font-medium tracking-[0.1em] transition-colors group-hover:text-terra lg:text-[17px]">
            <Link href={href}>{recipe.name}</Link>
          </h3>
          <CardShoppingButton
            recipe={{
              slug: recipe.slug,
              name: recipe.name,
              ingredients: recipe.ingredients,
            }}
          />
        </div>
      </div>

      {/* 標籤：透明底、細框線；只排一行，放不下的藏起來 */}
      <p className="mx-3 mb-3 mt-1.5 flex h-6 flex-wrap gap-x-1.5 overflow-hidden text-[11px] tracking-[0.05em] text-ink/55 lg:mx-4 lg:mb-4">
        {recipe.tags.slice(0, MAX_TAGS).map((t) =>
          onTagClick ? (
            <button
              key={t}
              type="button"
              onClick={() => onTagClick(t)}
              aria-pressed={activeTag === t}
              aria-label={`搜尋標籤 ${t}`}
              className={tagClass(t)}
            >
              #{t}
            </button>
          ) : (
            <Link
              key={t}
              href={`/tags/${encodeURIComponent(t)}`}
              className={tagClass(t)}
            >
              #{t}
            </Link>
          ),
        )}
      </p>
    </article>
  );
}
