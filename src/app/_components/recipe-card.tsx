import Image from "next/image";
import Link from "next/link";
import type { Recipe } from "@/data/recipes";

const MAX_TAGS = 3;

/**
 * 食譜卡片：照片 → 分類 → 菜名 → 分隔線 → 標籤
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
    <article className="text-center">
      {/* hover 效果只綁在照片＋菜名這個連結上，滑到標籤時不會觸發 */}
      <Link href={href} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm" style={{ backgroundColor: recipe.tone }}>
          <Image
            src={recipe.photo}
            alt={recipe.name}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        {/* 分類：橘色小字 */}
        <p className="mt-5 text-[11px] leading-none tracking-[0.3em] text-terra">{recipe.category}</p>
        <h3 className="mt-2.5 text-[15px] font-medium leading-snug tracking-[0.15em] transition-colors group-hover:text-terra">
          {recipe.name}
        </h3>
      </Link>

      {/* 菜名下的分隔線：與照片同寬，上下留出呼吸空間 */}
      <span aria-hidden className="mt-4 block h-px w-full bg-ink/[0.06]" />

      {/* 標籤：透明底、細框線；換行時兩行之間拉開 */}
      <p className="mt-4 flex flex-wrap justify-center gap-x-1.5 gap-y-2.5 text-[11px] tracking-[0.05em] text-ink/55">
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
            <Link key={t} href={`/tags/${encodeURIComponent(t)}`} className={tagClass(t)}>
              #{t}
            </Link>
          ),
        )}
      </p>
    </article>
  );
}
