"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PaperTexture from "./paper-texture";
import type { JournalEntry } from "@/data/journal";

// 不規則的柔和圓形，讓隨筆照片像擺在盤子上
const blobs = [
  "rounded-[48%_52%_45%_55%/55%_45%_55%_45%]",
  "rounded-[55%_45%_52%_48%/45%_55%_48%_52%]",
  "rounded-[45%_55%_55%_45%/52%_48%_52%_48%]",
];

const ALL = "全部";

/** 依日期（YYYY.MM.DD）把隨筆分成每個月一組，保持原本由新到舊的順序 */
function byMonth(entries: JournalEntry[]) {
  const groups: { year: string; month: string; entries: JournalEntry[] }[] = [];
  for (const entry of entries) {
    const [year, month] = entry.date.split(".");
    const last = groups.at(-1);
    if (last && last.year === year && last.month === month) last.entries.push(entry);
    else groups.push({ year, month, entries: [entry] });
  }
  return groups;
}

/**
 * 全部隨筆：上面是年份下拉選單（預設最新的一年），下面依月份分組。
 * 電腦／平板是圓形照片的格狀排列；手機改成「小圖＋文字」的緊湊列表。
 */
export default function JournalList({ entries }: { entries: JournalEntry[] }) {
  const years = [...new Set(entries.map((e) => e.date.slice(0, 4)))]; // 資料由新到舊，年份也是
  const [year, setYear] = useState(years[0] ?? ALL);
  const shown = year === ALL ? entries : entries.filter((e) => e.date.startsWith(year));
  let n = 0;

  return (
    <>
      {/* 年份：下拉選單，年份再多也不佔空間 */}
      <div className="mt-5 flex items-center gap-3">
        <label htmlFor="journal-year" className="text-xs tracking-[0.2em] text-ink/55">
          年份
        </label>
        <div className="relative">
          <select
            id="journal-year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="h-10 cursor-pointer appearance-none rounded-full border border-ink/15 bg-cream pl-5 pr-11 text-sm tracking-[0.12em] text-ink/80 outline-none transition-colors hover:border-terra focus:border-terra"
          >
            {[ALL, ...years].map((y) => {
              const count = y === ALL ? entries.length : entries.filter((e) => e.date.startsWith(y)).length;
              return (
                <option key={y} value={y}>
                  {y === ALL ? "全部年份" : `${y} 年`}（{count}）
                </option>
              );
            })}
          </select>
          <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute right-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-terra">
            <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-3xl bg-latte px-5 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:px-12 lg:pt-12 xl:px-16">
        <PaperTexture variant="journal" />
        <div className="relative space-y-12 sm:space-y-16">
          {byMonth(shown).map((g) => (
            <section key={g.year + g.month} aria-label={`${g.year} 年 ${Number(g.month)} 月`}>
              <h3 className="flex items-center gap-4">
                <span className="flex items-baseline gap-2">
                  <span className="text-3xl font-light leading-none text-terra">{g.month}</span>
                  <span className="text-sm font-bold tracking-[0.2em]">月</span>
                  <span className="ml-1 text-[11px] tracking-[0.3em] text-ink/45">{g.year}</span>
                </span>
                <span aria-hidden className="h-px flex-1 bg-ink/15" />
                <span className="text-[11px] tracking-[0.2em] text-ink/45">{g.entries.length} 篇</span>
              </h3>
              <div className="mt-5 grid gap-y-1 sm:mt-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14 lg:grid-cols-3">
                {g.entries.map((entry) => (
                  <JournalCard key={entry.slug} entry={entry} index={n++} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

/** 一篇隨筆：手機是左圖右文的一列；sm 以上是置中的圓形照片卡片 */
function JournalCard({ entry, index }: { entry: JournalEntry; index: number }) {
  return (
    <article className="flex w-full sm:text-center">
      {/* 整張卡片點進去看成品與心得；卡片等高，「食事手記」固定在底部對齊 */}
      <Link
        href={`/journal/${entry.slug}`}
        className="group flex w-full items-center gap-4 rounded-2xl py-3 pr-1 sm:flex-col sm:pr-0 sm:items-stretch sm:gap-0 sm:py-0"
      >
        <div
          className={`relative aspect-square w-[5.5rem] shrink-0 overflow-hidden bg-cream shadow-[0_18px_40px_-24px_rgba(43,42,40,0.45)] sm:mx-auto sm:w-[88%] ${blobs[index % blobs.length]}`}
        >
          <Image
            src={entry.photo}
            alt={entry.title}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 88px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col sm:mx-auto sm:w-[88%] sm:items-center">
          <time className="block text-[11px] tracking-[0.2em] text-terra sm:mt-7">{entry.date}</time>
          <h3 className="mt-1 truncate text-[15px] font-bold tracking-[0.1em] transition-colors group-hover:text-terra sm:mt-2 sm:whitespace-normal sm:text-[17px] sm:tracking-[0.12em]">
            {entry.title}
          </h3>
          {/* 摘要：手機一行、電腦最多兩行，超過以「…」結尾 */}
          <p className="mt-1 line-clamp-1 text-xs leading-6 tracking-[0.06em] text-ink/60 sm:mt-3 sm:line-clamp-2 sm:text-[13px] sm:leading-7 sm:text-ink/65">
            {entry.text}
          </p>
          <span className="mt-auto hidden items-center gap-2 border-b border-ink/25 pb-0.5 pt-4 text-xs tracking-[0.2em] text-ink/60 transition-colors group-hover:border-terra group-hover:text-terra sm:inline-flex">
            食事手記 <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </div>
        {/* 手機：右邊的小箭頭 */}
        <span aria-hidden className="text-ink/35 transition-colors group-hover:text-terra sm:hidden">
          →
        </span>
      </Link>
    </article>
  );
}
