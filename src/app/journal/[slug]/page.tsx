import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BackToList from "../../_components/back-to-list";
import { SiteFooter, SiteHeader } from "../../_components/site-chrome";
import { getJournal, journal, journalRecipe } from "@/data/journal";
import { formatTime } from "@/data/recipes";

export function generateStaticParams() {
  return journal.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const entry = getJournal((await params).slug);
  if (!entry) return {};
  return { title: `${entry.title}｜餐桌隨筆｜食序`, description: entry.text };
}

/** 外框立即顯示；讀取網址參數的內容放在 Suspense 裡 */
export default function JournalPage({ params }: PageProps<"/journal/[slug]">) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 md:px-10">
        <Suspense fallback={<JournalSkeleton />}>
          <JournalContent params={params} />
        </Suspense>
      </main>
      <SiteFooter />
      {/* 右下浮動按鈕：隨時回到隨筆列表 */}
      <BackToList href="/#journal" label="隨筆列表" />
    </div>
  );
}

function JournalSkeleton() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="h-14" />
      <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-4">
        <div className="h-3 w-20 bg-latte" />
        <div className="h-9 w-3/4 bg-latte" />
        <div className="h-4 w-2/3 bg-latte" />
      </div>
      <div className="mx-auto mt-14 aspect-[16/10] max-w-4xl rounded-2xl bg-latte" />
    </div>
  );
}

async function JournalContent({ params }: { params: PageProps<"/journal/[slug]">["params"] }) {
  const entry = getJournal((await params).slug);
  if (!entry) notFound();

  const recipe = journalRecipe(entry);
  const i = journal.indexOf(entry);
  // 列表由新到舊排列：前一篇（較新）、下一篇（較舊）
  const newer = i > 0 ? journal[i - 1] : null;
  const older = i < journal.length - 1 ? journal[i + 1] : null;

  return (
    <>
      <div className="py-5 text-xs tracking-[0.2em] text-ink/50">
        <Link href="/#journal" className="transition-colors hover:text-terra">
          ← 回到餐桌隨筆
        </Link>
      </div>

      <article>
        {/* 標頭：置中 */}
        <header className="mx-auto max-w-2xl pt-8 text-center">
          <time className="text-xs tracking-[0.3em] text-terra">{entry.date}</time>
          {/* text-balance：標題換行時兩行長度平均，不會剩一兩個字掉到第二行 */}
          <h1 className="mt-4 text-balance text-3xl font-bold leading-snug tracking-[0.15em] md:text-4xl">{entry.title}</h1>
          <p className="mt-5 text-[15px] leading-8 tracking-[0.1em] text-ink/60">{entry.text}</p>
        </header>

        {/* 成品照片 */}
        <figure className="mx-auto mt-12 max-w-4xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-latte">
            <Image src={entry.photo} alt={`${entry.title}的成品`} fill priority sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-center text-[11px] tracking-[0.2em] text-ink/40">
            成品｜{recipe?.name ?? entry.title}
          </figcaption>
        </figure>

        {/* 心得 */}
        <div className="mx-auto mt-16 max-w-2xl">
          <h2 className="flex items-baseline gap-3 text-lg font-bold tracking-[0.25em]">
            心得 <span className="text-[10px] font-normal tracking-[0.3em] text-ink/40">NOTES</span>
          </h2>
          <div className="mt-6 space-y-6 text-[15px] leading-[2.1] tracking-[0.08em] text-ink/80">
            {entry.body.map((p, n) => (
              <p key={n}>{p}</p>
            ))}
          </div>

          {/* 下次想調整 */}
          {entry.nextTime.length > 0 && (
            <aside className="mt-12 rounded-2xl bg-latte px-7 py-6">
              <p className="text-xs font-bold tracking-[0.3em]">下次想調整</p>
              <ul className="mt-4 space-y-2.5 text-sm leading-7 tracking-[0.06em] text-ink/75">
                {entry.nextTime.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-terra" />
                    {t}
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* 這次參考的食譜 */}
          {recipe && (
            <Link
              href={`/recipes/${recipe.slug}`}
              className="group mt-12 flex items-center gap-5 border-y border-ink/15 py-5"
            >
              <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-sm bg-latte">
                <Image src={recipe.photo} alt="" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] tracking-[0.3em] text-ink/45">這次參考的食譜</p>
                <p className="mt-1 text-base font-medium tracking-[0.12em] transition-colors group-hover:text-terra">{recipe.name}</p>
                <p className="mt-0.5 text-[11px] tracking-[0.1em] text-ink/45">
                  {formatTime(recipe.time)}・{recipe.serves}
                </p>
              </div>
              <span aria-hidden className="text-ink/40 transition-all group-hover:translate-x-1 group-hover:text-terra">→</span>
            </Link>
          )}
        </div>
      </article>

      {/* 較新／較舊的隨筆 */}
      <nav className="mx-auto mt-16 grid max-w-2xl grid-cols-2 border-t border-ink/15 py-10 text-sm tracking-[0.12em]">
        {newer ? (
          <Link href={`/journal/${newer.slug}`} className="flex flex-col gap-1 transition-colors hover:text-terra">
            <span className="text-[10px] tracking-[0.3em] text-ink/45">← 較新的隨筆</span>
            {newer.title}
          </Link>
        ) : (
          <span />
        )}
        {older && (
          <Link href={`/journal/${older.slug}`} className="flex flex-col items-end gap-1 text-right transition-colors hover:text-terra">
            <span className="text-[10px] tracking-[0.3em] text-ink/45">較舊的隨筆 →</span>
            {older.title}
          </Link>
        )}
      </nav>
    </>
  );
}
