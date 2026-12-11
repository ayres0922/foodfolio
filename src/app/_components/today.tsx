"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Logo from "./logo";
import PaperTexture from "./paper-texture";
import { recipeNo, recipes } from "@/data/recipes";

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

/**
 * 今日餐桌：米色圓角區塊，左邊說明文字、右邊橫式翻牌（手機上文字在上、翻牌在下）。
 * 點牌卡翻開，隨機翻出一道收藏的食譜；按「換一道」會蓋回去，要再點一次牌卡才翻出另一道。
 */
export default function Today() {
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);
  const [draws, setDraws] = useState(0);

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

  // 換一道：只把牌蓋回背面，要再點一次牌卡才會翻出新的一道
  const flipBack = () => setFlipped(false);

  const recipe = recipes[index];

  return (
    <section id="today" className="relative scroll-mt-4 md:overflow-hidden md:rounded-3xl md:bg-latte">
      <PaperTexture variant="today" className="hidden md:block" />

      {/* 平板、電腦版：左文字、右翻牌；手機版只留翻牌 */}
      <div className="relative grid items-center pb-2 pr-1 md:grid-cols-[1fr_auto] md:gap-6 md:px-8 md:py-8 lg:gap-8 lg:px-10 lg:py-9 xl:gap-12 xl:px-12">
        {/* ── 左：說明文字（平板以上） ── */}
        <div className="hidden md:block">
          <p className="inline-flex items-center gap-3 text-xs tracking-[0.25em] text-ink/60">
            <span aria-hidden className="h-4 w-px rotate-[-25deg] bg-terra" />
            今天吃什麼？
            <span aria-hidden className="h-4 w-px rotate-[25deg] bg-terra" />
          </p>
          <h1 className="mt-4 text-[34px] font-bold tracking-[0.2em] lg:text-[40px] xl:text-[44px]">
            今日<span className="text-terra">餐桌</span>
          </h1>
          <p className="mt-3 text-[10px] tracking-[0.45em] text-ink/45">A LITTLE INSPIRATION FOR TODAY</p>
          <p className="mt-4 text-sm leading-7 tracking-[0.12em] text-ink/75">
            從收藏的食譜中，翻出今天的料理靈感。
          </p>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-terra px-3 py-1 text-[11px] tracking-[0.15em] text-white">隨機翻牌</span>
            <span className="rounded-full bg-ai px-3 py-1 text-[11px] tracking-[0.15em] text-white">家常料理</span>
          </div>
        </div>

        {/* ── 右：橫式翻牌 ── */}
        <div className="relative mx-auto w-full max-w-xl md:mx-0 md:w-[360px] lg:w-[400px] xl:w-[500px]">
          {/* 後方的牌疊 */}
          <div aria-hidden className="absolute inset-0">
            <div className="absolute inset-0 translate-x-2.5 translate-y-2 rotate-[2deg] rounded-[26px] border border-ink/10 bg-[#e7dccd]" />
            <div className="absolute inset-0 -translate-x-1.5 translate-y-1 -rotate-[1.2deg] rounded-[26px] border border-ink/10 bg-[#f7f2ea]" />
          </div>

          <div className="group relative perspective-[2000px]">
            <div
              className={`relative aspect-[8/5] w-full transition-transform md:aspect-[3/2] duration-[800ms] ease-[cubic-bezier(.3,.7,.2,1)] transform-3d motion-reduce:transition-none ${
                flipped ? "rotate-y-180" : "group-hover:-translate-y-1.5 group-hover:rotate-y-[6deg]"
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

                <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 sm:gap-6">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-latte shadow-[0_0_0_1px_rgba(43,42,40,0.12),0_0_0_8px_rgba(243,236,226,0.7)] sm:h-32 sm:w-32 xl:h-36 xl:w-36">
                    <Logo className="h-auto w-16 sm:w-20 xl:w-24" />
                  </span>
                  <span className="flex flex-col items-center gap-2">
                    <span className="text-sm font-medium tracking-[0.35em] text-ink/75">翻開今日料理</span>
                    <span className="text-[9px] tracking-[0.5em] text-ink/40">TAP TO REVEAL</span>
                  </span>
                </span>
              </button>

              {/* ── 正面：照片在左、內容在右 ── */}
              <div
                inert={!flipped}
                aria-live="polite"
                className={`absolute inset-0 flex rotate-y-180 overflow-hidden rounded-[26px] bg-cream p-3 backface-hidden ${cardShadow}`}
              >
                <span aria-hidden className="pointer-events-none absolute inset-3 rounded-[18px] border border-ink/15" />

                {/* 照片 */}
                <div
                  className="relative m-2 mr-0 w-[44%] shrink-0 overflow-hidden rounded-[14px] md:w-[42%]"
                  style={{ backgroundColor: recipe.tone }}
                >
                  <Image src={recipe.photo} alt={recipe.name} fill sizes="(min-width: 1024px) 200px, 44vw" className="object-cover" />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-cream/90 px-2.5 py-1 text-[9px] font-medium tracking-[0.3em] text-ink/70 backdrop-blur-sm">
                    No.{recipeNo(recipe)}
                  </span>
                </div>

                {/* 內容 */}
                <div className="flex min-w-0 flex-1 flex-col px-4 pb-2 pt-3 sm:px-6 sm:pt-5 xl:px-7 xl:pt-6">
                  <p className="text-[9px] tracking-[0.45em] text-terra">TODAY&apos;S PICK</p>
                  <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug tracking-[0.1em] sm:mt-2 sm:text-2xl md:text-xl xl:text-2xl">
                    {recipe.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] tracking-[0.15em] text-ink/50">{recipe.serves}</p>
                  <p className="mt-3 hidden text-[13px] leading-6 tracking-[0.06em] text-ink/70 sm:line-clamp-2 md:line-clamp-1 lg:line-clamp-2 xl:line-clamp-3">「{recipe.note}」</p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-2">
                    <button
                      type="button"
                      onClick={flipBack}
                      className="inline-flex items-center gap-1.5 py-1 text-xs tracking-[0.2em] text-ink/55 transition-colors hover:text-terra"
                    >
                      <span aria-hidden className="text-sm">↻</span>換一道
                    </button>
                    <Link
                      href={`/recipes/${recipe.slug}`}
                      className="group/link inline-flex items-center gap-2 rounded-full bg-ai py-1.5 pl-3.5 pr-2.5 text-[11px] font-medium tracking-[0.15em] text-cream transition-colors hover:bg-terra sm:py-2 sm:pl-4 sm:pr-3 sm:text-xs sm:tracking-[0.2em]"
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
      </div>
    </section>
  );
}
