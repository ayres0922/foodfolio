"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { JournalEntry } from "@/data/journal";

// 不規則的柔和圓形，讓隨筆照片像擺在盤子上
const blobs = [
  "rounded-[48%_52%_45%_55%/55%_45%_55%_45%]",
  "rounded-[55%_45%_52%_48%/45%_55%_48%_52%]",
  "rounded-[45%_55%_55%_45%/52%_48%_52%_48%]",
];

/** 一次最多並排幾篇；超過就改成左右箭頭切換 */
const PER_VIEW = 3;

/** 隨筆列表：三篇以內並排，超過三篇改成可左右滑動、有箭頭的預覽 */
export default function JournalList({ entries }: { entries: JournalEntry[] }) {
  if (entries.length <= PER_VIEW) {
    return (
      <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry, i) => (
          <JournalCard key={entry.slug} entry={entry} index={i} />
        ))}
      </div>
    );
  }
  return <JournalCarousel entries={entries} />;
}

function JournalCarousel({ entries }: { entries: JournalEntry[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  // 箭頭對齊照片的垂直中心（照片大小會隨螢幕寬度改變，所以用量的）
  const [arrowTop, setArrowTop] = useState<number | null>(null);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    const photo = el.querySelector<HTMLElement>("[data-photo]");
    if (photo && wrap.current) {
      const p = photo.getBoundingClientRect();
      setArrowTop(p.top - wrap.current.getBoundingClientRect().top + p.height / 2);
    }
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  // 每次捲動一張卡片的寬度（含間距）
  const scrollByCard = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <div ref={wrap} className="relative mt-14">
      {/* 箭頭在左右兩側照片旁，跟照片拉開一點距離 */}
      <ArrowButton side="left" top={arrowTop} disabled={atStart} onClick={() => scrollByCard(-1)} />
      <ArrowButton side="right" top={arrowTop} disabled={atEnd} onClick={() => scrollByCard(1)} />

      <div
        ref={track}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-10 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {entries.map((entry, i) => (
          <div
            key={entry.slug}
            className="flex w-full shrink-0 snap-start sm:w-[calc(50%-20px)] lg:w-[calc((100%-80px)/3)]"
          >
            <JournalCard entry={entry} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ArrowButton({
  side,
  top,
  disabled,
  onClick,
}: {
  side: "left" | "right";
  top: number | null;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "left" ? "上一篇隨筆" : "下一篇隨筆"}
      // 量到照片位置前先放在大約的高度
      style={{ top: top ?? "35%" }}
      className={`group/arrow absolute z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream/60 text-ink/70 shadow-[0_6px_16px_-8px_rgba(43,42,40,0.3)] backdrop-blur-sm transition-colors hover:bg-terra hover:text-white disabled:pointer-events-none disabled:invisible md:h-12 md:w-12 ${
        // 依頁面左右留白決定能往外推多少，避免超出畫面
        // 平板（md～lg）只往外推一點，跟螢幕邊緣保留約 24px
        side === "left" ? "-left-3 md:-left-4 xl:-left-16" : "-right-3 md:-right-4 xl:-right-16"
      }`}
    >
      {/* 圓圈按鈕裡的短箭頭：hover 時底色變橘、箭頭往方向挪一點 */}
      <svg
        aria-hidden
        viewBox="0 0 20 12"
        className={`h-3 w-4 transition-transform md:w-5 ${
          side === "left" ? "group-hover/arrow:-translate-x-0.5" : "group-hover/arrow:translate-x-0.5"
        }`}
      >
        <path
          d={side === "left" ? "M19 6H2M7 1 2 6l5 5" : "M1 6h17M13 1l5 5-5 5"}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function JournalCard({ entry, index }: { entry: JournalEntry; index: number }) {
  return (
    <article className="flex w-full text-center">
      {/* 整張卡片點進去看成品與心得；卡片等高，「食事手記」固定在底部對齊 */}
      <Link href={`/journal/${entry.slug}`} className="group flex w-full flex-col">
        <div
          data-photo
          className={`relative mx-auto aspect-square w-[88%] overflow-hidden bg-cream shadow-[0_18px_40px_-24px_rgba(43,42,40,0.45)] ${blobs[index % blobs.length]}`}
        >
          <Image
            src={entry.photo}
            alt={entry.title}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="mx-auto flex w-[88%] flex-1 flex-col items-center">
          <time className="mt-7 block text-[11px] tracking-[0.2em] text-terra">{entry.date}</time>
          <h3 className="mt-2 text-[17px] font-bold tracking-[0.12em] transition-colors group-hover:text-terra">
            {entry.title}
          </h3>
          {/* 摘要最多兩行，超過以「…」結尾 */}
          <p className="mt-3 line-clamp-2 text-[13px] leading-7 tracking-[0.06em] text-ink/65">{entry.text}</p>
          <span className="mt-auto inline-flex items-center gap-2 border-b border-ink/25 pb-0.5 pt-4 text-xs tracking-[0.2em] text-ink/60 transition-colors group-hover:border-terra group-hover:text-terra">
            食事手記 <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
