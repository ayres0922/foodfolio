"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import Logo from "./logo";
import { formatTime, recipeNo, recipes } from "@/data/recipes";

const FLIP_MS = 800;

const cardShadow =
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_32px_60px_-32px_rgba(43,42,40,0.55),0_10px_22px_-14px_rgba(43,42,40,0.25)]";

/** 撲克牌式的角落標記 */
function Corner({ className = "" }: { className?: string }) {
  return (
    <span className={`absolute flex flex-col items-center gap-1.5 text-ink/55 ${className}`}>
      <span className="text-[11px] font-bold leading-none tracking-[0.3em] [writing-mode:vertical-rl]">今日</span>
      <span className="h-px w-3 bg-terra" />
      <span className="text-[8px] leading-none tracking-[0.2em]">TODAY</span>
    </span>
  );
}

/** 今日餐桌：點擊翻牌，隨機翻出一道收藏的食譜 */
export default function FlipCard() {
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);
  const [draws, setDraws] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reveal = () => {
    setIndex((prev) => {
      if (draws === 0 || recipes.length < 2) return Math.floor(Math.random() * recipes.length);
      let next = prev;
      while (next === prev) next = Math.floor(Math.random() * recipes.length);
      return next;
    });
    setDraws((d) => d + 1);
    setFlipped(true);
  };

  // 換一道：先蓋回去，翻到背面後再翻開新的一道
  const drawAgain = () => {
    if (timer.current) clearTimeout(timer.current);
    setFlipped(false);
    timer.current = setTimeout(reveal, FLIP_MS);
  };

  const recipe = recipes[index];

  return (
    // 手機上牌卡縮窄一點，後方斜放的牌才不會超出畫面造成橫向捲動
    <div className="relative w-[88%] max-w-[21rem] sm:w-full">
      {/* 後方的牌疊 */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 translate-x-3 translate-y-2 rotate-[5deg] rounded-[26px] border border-ink/10 bg-[#e7dccd]" />
        <div className="absolute inset-0 -translate-x-2 translate-y-1 -rotate-[3deg] rounded-[26px] border border-ink/10 bg-[#f7f2ea]" />
      </div>

      <div className="group relative perspective-[1600px]">
        <div
          className={`relative aspect-[5/7] w-full transition-transform duration-[800ms] ease-[cubic-bezier(.3,.7,.2,1)] transform-3d motion-reduce:transition-none ${
            flipped ? "rotate-y-180" : "group-hover:-translate-y-1.5 group-hover:rotate-y-[10deg]"
          }`}
        >
          {/* ── 背面 ── */}
          <button
            type="button"
            onClick={reveal}
            inert={flipped}
            aria-label="翻開今日料理"
            className={`absolute inset-0 overflow-hidden rounded-[26px] bg-cream backface-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terra ${cardShadow}`}
          >
            {/* 細點底紋 */}
            <span
              aria-hidden
              className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(43,42,40,0.12)_1px,transparent_1px)] [background-size:14px_14px]"
            />
            {/* 內框雙線 */}
            <span aria-hidden className="absolute inset-3 rounded-[18px] border border-ink/20" />
            <span aria-hidden className="absolute inset-[18px] rounded-[14px] border border-ink/10" />

            <Corner className="left-7 top-7" />
            <Corner className="bottom-7 right-7 rotate-180" />

            <span className="absolute inset-0 flex flex-col items-center justify-center gap-6">
              <span className="flex h-40 w-40 items-center justify-center rounded-full bg-latte shadow-[0_0_0_1px_rgba(43,42,40,0.12),0_0_0_8px_rgba(243,236,226,0.7)]">
                <Logo className="h-auto w-[6.5rem]" />
              </span>
              <span className="flex flex-col items-center gap-2">
                <span className="text-sm font-medium tracking-[0.35em] text-ink/75">翻開今日料理</span>
                <span className="text-[9px] tracking-[0.5em] text-ink/40">TAP TO REVEAL</span>
              </span>
            </span>
          </button>

          {/* ── 正面 ── */}
          <div
            inert={!flipped}
            aria-live="polite"
            className={`absolute inset-0 flex rotate-y-180 flex-col overflow-hidden rounded-[26px] bg-cream p-3 backface-hidden ${cardShadow}`}
          >
            <span aria-hidden className="pointer-events-none absolute inset-3 rounded-[18px] border border-ink/15" />

            {/* 照片 */}
            <div className="relative m-2 mb-0 aspect-[4/3] overflow-hidden rounded-[14px]" style={{ backgroundColor: recipe.tone }}>
              <Image
                src={recipe.photo}
                alt={recipe.name}
                fill
                sizes="336px"
                className="object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[9px] font-medium tracking-[0.3em] text-ink/70 backdrop-blur-sm">
                No.{recipeNo(recipe)}
              </span>
            </div>

            {/* 內容 */}
            <div className="flex flex-1 flex-col px-5 pb-4 pt-5">
              <p className="text-[9px] tracking-[0.45em] text-terra">TODAY&apos;S PICK</p>
              <h3 className="mt-2 text-[1.6rem] font-bold leading-tight tracking-[0.12em]">{recipe.name}</h3>
              <p className="mt-2 flex items-center gap-2 text-[11px] tracking-[0.15em] text-ink/50">
                <span>{formatTime(recipe.time)}</span>
                <span className="h-2.5 w-px bg-ink/20" />
                <span>{recipe.serves}</span>
              </p>
              <p className="mt-3 text-[13px] leading-6 tracking-[0.06em] text-ink/70">「{recipe.note}」</p>

              <div className="mt-auto flex items-center justify-between pt-3">
                <button
                  type="button"
                  onClick={drawAgain}
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.2em] text-ink/55 transition-colors hover:text-terra"
                >
                  <span aria-hidden className="text-sm">↻</span>換一道
                </button>
                <Link
                  href={`/recipes/${recipe.slug}`}
                  className="group/link inline-flex items-center gap-2 rounded-full bg-ai py-2 pl-4 pr-3 text-xs font-medium tracking-[0.2em] text-cream transition-colors hover:bg-terra"
                >
                  看完整食譜
                  <span
                    aria-hidden
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-cream/15 transition-transform group-hover/link:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
