import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BackToList from "../../_components/back-to-list";
import { SiteFooter, SiteHeader } from "../../_components/site-chrome";
import { getRecipe, recipeNo, recipes } from "@/data/recipes";

export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/recipes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) return {};
  return { title: `${recipe.name}｜食序`, description: recipe.note };
}

/** 外框（頁首、頁尾）立即顯示；讀取網址參數的內容放在 Suspense 裡 */
export default function RecipePage({ params }: PageProps<"/recipes/[slug]">) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 md:px-10">
        <Suspense fallback={<RecipeSkeleton />}>
          <RecipeContent params={params} />
        </Suspense>
      </main>
      <SiteFooter />

      {/* 右下浮動按鈕：隨時回到食譜列表 */}
      <BackToList href="/#recipes" label="食譜列表" />
    </div>
  );
}

/** 載入中的骨架，版面與實際內容相近，避免跳動 */
function RecipeSkeleton() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="h-14" />
      <div className="grid gap-10 py-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16 md:py-14">
        <div className="mx-auto aspect-[4/3] w-full max-w-xs rounded-2xl bg-latte md:mx-0 md:aspect-[4/5] md:max-w-sm" />
        <div className="flex flex-col gap-5">
          <div className="h-12 w-2/3 bg-latte" />
          <div className="h-3 w-40 bg-latte" />
          <div className="mt-8 h-56 w-full rounded-2xl bg-latte lg:h-auto lg:flex-1" />
        </div>
      </div>
    </div>
  );
}

async function RecipeContent({ params }: { params: PageProps<"/recipes/[slug]">["params"] }) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();

  const i = recipes.indexOf(recipe);
  const prev = recipes[(i - 1 + recipes.length) % recipes.length];
  const next = recipes[(i + 1) % recipes.length];

  return (
    <>
        <div className="flex items-center justify-between py-5 text-xs tracking-[0.2em] text-ink/50">
          <Link href="/#recipes" className="transition-colors hover:text-terra">
            ← 回到食譜
          </Link>
          <span>
            No.{recipeNo(recipe)} / {String(recipes.length).padStart(2, "0")}
          </span>
        </div>

        {/* 標頭：照片＋基本資訊 */}
        {/* 照片欄約佔 4 成寬；手機上限制最大寬度，不會整個畫面都是照片 */}
        <section className="grid gap-10 py-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16 md:py-14">
          <div
            className="relative mx-auto aspect-[4/3] w-full max-w-xs overflow-hidden rounded-2xl md:mx-0 md:aspect-[4/5] md:max-w-sm"
            style={{ backgroundColor: recipe.tone }}
          >
            <Image src={recipe.photo} alt={recipe.name} fill priority sizes="(min-width: 768px) 384px, 320px" className="object-cover" />
          </div>
          {/* 桌機（lg 以上）：右欄高度跟照片一樣（absolute 不撐高，列高由照片決定），食材超過就往右邊新的一欄排；平板以下照長度往下排 */}
          <div className="lg:relative">
          <div className="lg:absolute lg:inset-0 lg:flex lg:flex-col">
            <h1 className="text-4xl font-bold tracking-[0.12em] md:text-5xl">{recipe.name}</h1>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs tracking-[0.06em] text-ink/45">
              {recipe.tags.map((t) => (
                <Link
                  key={t}
                  href={`/tags/${encodeURIComponent(t)}`}
                  className="transition-colors hover:text-terra"
                >
                  #{t}
                </Link>
              ))}
            </div>
            {/* 食材：直接放在標籤底下 */}
            <div className="mt-10 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
              <div className="flex items-end justify-between gap-4">
                <h2 className="flex items-baseline gap-3 text-lg font-bold tracking-[0.2em]">
                  食材 <span className="text-[10px] font-normal tracking-[0.3em] text-ink/45">INGREDIENTS</span>
                </h2>
                {/* 加入採買清單：之後再接上功能，目前只有外觀 */}
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 pb-0.5 text-xs tracking-[0.15em] text-ink/60 transition-colors hover:text-terra"
                >
                  <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5">
                    <path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  加入採買
                </button>
              </div>
              {/* 桌機：填滿到照片底部 */}
              <div className="mt-4 rounded-2xl bg-latte/70 px-6 py-2 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
                {/* 份量獨立一行、橫跨整個框，不加「份量」字樣 */}
                <p className="border-b border-ink/15 py-3 text-sm font-medium tracking-[0.08em]">{recipe.serves}</p>
                {/* 食材由上往下排滿一欄後接到右邊新的一欄 */}
                <ul className="lg:min-h-0 lg:flex-1 lg:columns-[13rem] lg:gap-x-8 lg:overflow-x-auto lg:[column-fill:auto]">
                {recipe.ingredients.map((item) => (
                  <li
                    key={item}
                    className="break-inside-avoid border-b border-dashed border-ink/15 py-3 text-sm tracking-[0.08em]"
                  >
                    {item}
                  </li>
                ))}
                </ul>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* 步驟：桌機上左邊緣對齊上方照片 */}
        <section className="border-t border-ink/15 py-16">
          <div className="mx-auto max-w-xs md:mx-0 md:max-w-3xl">
            <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-[0.2em]">
              步驟 <span className="text-[10px] font-normal tracking-[0.3em] text-ink/45">STEPS</span>
            </h2>
            <ol className="mt-6">
              {recipe.steps.map((step, n) => (
                <li key={n} className="flex gap-6 border-b border-ink/10 py-6 first:pt-2 last:border-0">
                  <span className="text-2xl font-light leading-none text-terra">{String(n + 1).padStart(2, "0")}</span>
                  <p className="text-[15px] leading-8 tracking-[0.06em] text-ink/80">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 上一道／下一道 */}
        <nav className="grid grid-cols-2 border-t border-ink/15 py-10 text-sm tracking-[0.15em]">
          <Link href={`/recipes/${prev.slug}`} className="group flex flex-col gap-1 transition-colors hover:text-terra">
            <span className="text-[10px] tracking-[0.3em] text-ink/45">← PREV</span>
            {prev.name}
          </Link>
          <Link href={`/recipes/${next.slug}`} className="group flex flex-col items-end gap-1 transition-colors hover:text-terra">
            <span className="text-[10px] tracking-[0.3em] text-ink/45">NEXT →</span>
            {next.name}
          </Link>
        </nav>
    </>
  );
}
