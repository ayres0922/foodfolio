import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import RecipeCard from "../../_components/recipe-card";
import { SiteFooter, SiteHeader } from "../../_components/site-chrome";
import { SectionTitle } from "../../_components/ui";
import { allTags, recipesByTag } from "@/data/recipes";

/** 網址中的中文可能仍是編碼狀態，統一解碼 */
function decodeTag(raw: string) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export function generateStaticParams() {
  return allTags().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps<"/tags/[tag]">): Promise<Metadata> {
  const tag = decodeTag((await params).tag);
  return { title: `#${tag} 的食譜｜食序` };
}

export default function TagPage({ params }: PageProps<"/tags/[tag]">) {
  return (
    <div className="site-page flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-10 md:px-10">
        <Suspense fallback={<TagSkeleton />}>
          <TagContent params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}

function TagSkeleton() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="mx-auto h-24 w-48 bg-latte" />
      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-16 md:gap-y-20 md:grid-cols-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="aspect-[4/3] rounded-sm bg-latte" />
        ))}
      </div>
    </div>
  );
}

async function TagContent({ params }: { params: PageProps<"/tags/[tag]">["params"] }) {
  const tag = decodeTag((await params).tag);
  const list = recipesByTag(tag);
  if (list.length === 0) notFound();

  return (
    <>
        <SectionTitle kicker={`共 ${list.length} 道食譜`} title={`#${tag}`} highlight={tag} en="TAG" as="h1" />

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-16 md:gap-y-20 md:grid-cols-3 lg:grid-cols-4">
          {list.map((recipe, i) => (
            <RecipeCard key={recipe.slug} recipe={recipe} eager={i < 4} />
          ))}
        </div>

        {/* 其他標籤 */}
        <div className="mt-24 border-t border-ink/15 pt-12 text-center">
          <p className="text-[10px] tracking-[0.4em] text-ink/40">OTHER TAGS</p>
          <div className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
            {allTags()
              .filter((t) => t.tag !== tag)
              .map(({ tag: t, count }) => (
                <Link
                  key={t}
                  href={`/tags/${encodeURIComponent(t)}`}
                  className="rounded-full border border-ink/15 bg-cream px-3 py-1 text-xs tracking-[0.08em] text-ink/60 transition-colors hover:border-terra hover:text-terra"
                >
                  #{t}
                  <span className="ml-1 text-[10px] text-ink/30">{count}</span>
                </Link>
              ))}
          </div>
          <Link href="/app#recipes" className="mt-10 inline-block border-b border-ink/30 pb-0.5 text-xs tracking-[0.2em] text-ink/60 hover:border-terra hover:text-terra">
            ← 回到全部食譜
          </Link>
        </div>
    </>
  );
}
