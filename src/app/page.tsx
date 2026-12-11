import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "./_components/logo";
import PaperTexture from "./_components/paper-texture";
import { SectionTitle, Wave } from "./_components/ui";
import { getRecipe, recipes } from "@/data/recipes";

export const metadata: Metadata = {
  title: "食序｜你的個人食譜集",
  description: "食序：收藏每一道想再做一次的料理，把日常的味道整理成有序的食譜本。翻一張牌決定今天吃什麼。",
};

const APP = "/app";

/** 主要按鈕：開始體驗（進入食譜本） */
function StartButton({ size = "lg" }: { size?: "sm" | "lg" }) {
  return (
    <Link
      href={APP}
      className={`group inline-flex items-center justify-center gap-3 rounded-full bg-ai text-cream transition-colors hover:bg-terra ${
        size === "lg" ? "px-9 py-4 text-sm tracking-[0.3em]" : "px-5 py-2.5 text-xs tracking-[0.25em]"
      }`}
    >
      開始體驗
      <span
        aria-hidden
        className={`flex items-center justify-center rounded-full bg-cream/15 transition-transform group-hover:translate-x-0.5 ${
          size === "lg" ? "h-6 w-6" : "h-5 w-5"
        }`}
      >
        →
      </span>
    </Link>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const features: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "今日翻牌",
    text: "不知道煮什麼的時候，翻一張牌，讓收藏的食譜替你決定今天的菜。",
    icon: <path {...stroke} d="M13 5c.8 5 2.5 6.8 7.5 7.5-5 .8-6.7 2.5-7.5 7.5-.8-5-2.5-6.7-7.5-7.5C10.5 11.8 12.2 10 13 5ZM23 18c.5 3 1.5 4 4.5 4.5-3 .5-4 1.5-4.5 4.5-.5-3-1.5-4-4.5-4.5 3-.5 4-1.5 4.5-4.5Z" />,
  },
  {
    title: "分類收藏",
    text: "主食、小菜、湯品、甜點，一道道家常味整齊排好，想找的時候馬上找得到。",
    icon: (
      <>
        <rect {...stroke} x="5.5" y="5.5" width="8.5" height="8.5" rx="2.5" />
        <rect {...stroke} x="18" y="5.5" width="8.5" height="8.5" rx="2.5" />
        <rect {...stroke} x="5.5" y="18" width="8.5" height="8.5" rx="2.5" />
        <rect {...stroke} x="18" y="18" width="8.5" height="8.5" rx="2.5" />
      </>
    ),
  },
  {
    title: "標籤搜尋",
    text: "用料理名稱、食材或 #標籤 找食譜。冰箱裡剩下什麼，就從那裡開始。",
    icon: (
      <>
        <circle {...stroke} cx="14" cy="14" r="8" />
        <path {...stroke} d="m20 20 6.5 6.5" />
      </>
    ),
  },
  {
    title: "採買清單",
    text: "看到想做的菜，把食材一鍵加入採買清單；去市場時打開清單，買好一樣勾一樣。",
    icon: (
      <>
        <path {...stroke} d="M4 6h3l2.6 13.2a2 2 0 0 0 2 1.6h9.6a2 2 0 0 0 2-1.5L27 10H8.2" />
        <circle {...stroke} cx="12.5" cy="25.5" r="1.5" />
        <circle {...stroke} cx="22" cy="25.5" r="1.5" />
      </>
    ),
  },
  {
    title: "餐桌隨筆",
    text: "做好的那一餐，配上照片和幾句心得，留下只屬於自己的味道記憶。",
    icon: <path {...stroke} d="M19 7.5 24.5 13M6 26l1.4-6L22 5.4a2.6 2.6 0 0 1 3.7 0l.9.9a2.6 2.6 0 0 1 0 3.7L12 24.6 6 26ZM17.5 26.5h9" />,
  },
  {
    title: "離線也能看",
    text: "加到手機主畫面，像 App 一樣開啟；看過的食譜，沒有網路也打得開。",
    icon: (
      <>
        <rect {...stroke} x="9" y="4.5" width="14" height="23" rx="3" />
        <path {...stroke} d="M14 23.5h4" />
      </>
    ),
  },
];

const steps = [
  { no: "01", title: "翻開食譜本", text: "不用下載、不用設定，打開就是一本排好的家常食譜。" },
  { no: "02", title: "翻一張牌", text: "今天的菜交給「今日餐桌」，不滿意就換一道。" },
  { no: "03", title: "照著煮", text: "份量、材料、步驟都在，做完再寫下一篇餐桌隨筆。" },
];

/** 主視覺：三張錯落的食譜牌卡 */
const heroCards = [recipes[0], recipes[8], recipes[14]].filter(Boolean);

/** 哪些味道值得收藏（照片只是氣氛，傾斜角度錯開像隨手貼上去） */
const memories = [
  {
    title: "外婆的老味道",
    text: "「鹽放一點點就好」這種說不清的份量，趁現在好好記下來。",
    photo: "/recipes/herbal-chicken-soup.jpg",
    tilt: "-rotate-[2deg]",
  },
  {
    title: "旅行帶回來的味道",
    text: "在異地吃過一次就忘不了的那一碗，回家試著做出來。",
    photo: "/recipes/spicy-clam-soup.jpg",
    tilt: "rotate-[1.5deg] md:translate-y-4",
  },
  {
    title: "存了卻找不到的那一道",
    text: "散落在截圖、書籤和筆記裡的食譜，終於有地方好好收著。",
    photo: "/recipes/tiramisu.jpg",
    tilt: "rotate-[1deg] md:-rotate-[1deg]",
  },
  {
    title: "冰箱剩什麼就煮什麼",
    text: "某個下雨天的即興料理，意外好吃，下次還想再做一次。",
    photo: "/recipes/tomato-broccoli-egg-soup.jpg",
    tilt: "-rotate-[1.5deg] md:rotate-[2deg] md:translate-y-3",
  },
];

/** 區塊裡的小標題 */
function SubTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center">
      <p className="inline-flex items-center gap-3 text-xs tracking-[0.25em] text-ink/55">
        <span aria-hidden className="h-4 w-px rotate-[-25deg] bg-terra" />
        {kicker}
        <span aria-hidden className="h-4 w-px rotate-[25deg] bg-terra" />
      </p>
      <h3 className="mt-3 text-[22px] font-bold tracking-[0.2em] md:text-[26px]">{title}</h3>
    </div>
  );
}

/**
 * 範例食譜上的說明：對話框樣式，放在說明對象的正下方，小尾巴往上指。
 * side：尾巴靠左或靠右（對齊說明對象的位置）。
 */
function Note({ n, children, side = "left" }: { n: number; children: ReactNode; side?: "left" | "right" }) {
  return (
    <span className="relative inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-2xl border border-terra/30 bg-cream px-3.5 py-2 text-xs tracking-[0.15em] text-ink/80 shadow-[0_10px_22px_-12px_rgba(43,42,40,0.4)]">
      {/* 對話框的小尾巴：轉 45 度的小方塊，只畫上方兩條邊 */}
      <span
        aria-hidden
        className={`absolute -top-[7px] h-3 w-3 rotate-45 border-l border-t border-terra/30 bg-cream ${side === "left" ? "left-5" : "right-5"}`}
      />
      <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-terra text-[10px] font-bold text-white">{n}</span>
      <span className="relative">{children}</span>
    </span>
  );
}

/**
 * 一份食譜長這樣：照食譜內頁的版型做一張範例（照片在左；名稱、標籤、食材在右；下面是步驟）。
 * 每個說明對話框都放在對應位置的正下方，不歪斜、不疊在內容上。只是展示，不能點；資料用「炸豬排丼」。
 */
function RecipeSample() {
  const r = getRecipe("tonkatsu-don") ?? recipes[0];
  return (
    <div aria-hidden className="relative mx-auto">
      <span className="absolute -top-5 right-6 z-20 rounded-full bg-ai px-5 py-2 text-[15px] font-bold tracking-[0.35em] text-cream shadow-[0_10px_24px_-10px_rgba(36,50,79,0.7)] md:right-8">
        範例
      </span>
      <div className="rounded-[28px] bg-background p-5 shadow-[0_40px_80px_-40px_rgba(43,42,40,0.55)] ring-1 ring-ink/10 sm:p-7 md:p-9">
        <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
          {/* 照片 */}
          <div className="flex flex-col gap-4">
            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl md:aspect-auto md:flex-1"
              style={{ backgroundColor: r.tone }}
            >
              <Image src={r.photo} alt="" fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover" />
            </div>
            <Note n={1}>拍下成品照</Note>
          </div>

          {/* 名稱、標籤、食材 */}
          <div className="flex flex-col">
            <p className="text-2xl font-bold tracking-[0.12em] md:text-[34px]">{r.name}</p>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs tracking-[0.06em] text-ink/45">
              {r.tags.map((t) => (
                <span key={t}>#{t}</span>
              ))}
            </p>

            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="flex items-baseline gap-3 text-lg font-bold tracking-[0.2em]">
                食材 <span className="text-[10px] font-normal tracking-[0.3em] text-ink/45">INGREDIENTS</span>
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs tracking-[0.15em] text-terra ring-1 ring-terra/50">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5">
                  <path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                加入採買
              </span>
            </div>
            <div className="mt-3 self-end">
              <Note n={4} side="right">
                一鍵加入採買清單
              </Note>
            </div>

            <div className="mt-4 grid flex-1 gap-5 rounded-2xl bg-latte/70 px-6 pb-6 pt-2 sm:grid-cols-[1fr_auto] sm:items-start">
              <div>
                <p className="border-b border-ink/15 py-3 text-sm font-medium tracking-[0.08em]">{r.serves}</p>
                <ul>
                  {r.ingredients.map((item) => (
                    <li key={item} className="border-b border-dashed border-ink/15 py-3 text-sm tracking-[0.08em]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 採買清單的小預覽 */}
              <div className="w-full rounded-xl bg-cream px-4 pb-4 pt-3 shadow-[0_16px_30px_-18px_rgba(43,42,40,0.5)] ring-1 ring-ink/10 sm:mt-4 sm:w-52">
                <p className="flex items-center justify-between border-b border-dashed border-ink/15 pb-2 text-[13px] font-bold tracking-[0.2em]">
                  採買清單
                  <span className="text-[10px] font-normal tracking-[0.1em] text-ink/40">3 項</span>
                </p>
                <ul className="mt-2 space-y-1.5 text-xs tracking-[0.08em]">
                  {[
                    { item: "豬里肌排 1 片", done: true },
                    { item: "麵包粉", done: false },
                    { item: "味醂", done: false },
                  ].map(({ item, done }) => (
                    <li key={item} className={`flex items-center gap-2 ${done ? "text-ink/35 line-through" : "text-ink/75"}`}>
                      <span
                        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] border ${done ? "border-terra bg-terra text-white" : "border-ink/30"}`}
                      >
                        {done && (
                          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
                            <path d="m2.5 6 2.3 2.3L9.5 3.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[10px] tracking-[0.15em] text-ink/40">來自：炸豬排丼</p>
              </div>
            </div>
            <div className="mt-4">
              <Note n={2}>寫下份量與食材</Note>
            </div>
          </div>
        </div>

        {/* 步驟（只放前三步，後面淡出） */}
        <div className="mt-9 border-t border-ink/15 pt-7">
          <p className="flex items-baseline gap-3 text-lg font-bold tracking-[0.2em]">
            步驟 <span className="text-[10px] font-normal tracking-[0.3em] text-ink/45">STEPS</span>
          </p>
          <div className="mt-4">
            <Note n={3}>記下每一個步驟</Note>
          </div>
          <ol className="mt-3 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
            {r.steps.slice(0, 3).map((step, n) => (
              <li key={n} className="flex gap-6 border-b border-ink/10 py-4 last:border-0">
                <span className="text-2xl font-light leading-none text-terra">{String(n + 1).padStart(2, "0")}</span>
                <p className="text-sm leading-7 tracking-[0.06em] text-ink/80">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Landing() {
  return (
    <div className="flex flex-1 flex-col">
      {/* ── 頁首 ── */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <Link href="/" aria-label="食序 首頁">
          <Logo className="h-12 w-auto md:h-16" />
        </Link>
        <nav className="flex items-center gap-7">
          {[
            { href: "#features", label: "功能" },
            { href: "#sample", label: "範例" },
            { href: "#how", label: "使用方式" },
            { href: "#about", label: "關於" },
          ].map((l) => (
            <a key={l.href} href={l.href} className="hidden text-[13px] tracking-[0.2em] text-ink/70 transition-colors hover:text-terra md:inline">
              {l.label}
            </a>
          ))}
          <StartButton size="sm" />
        </nav>
      </header>

      <main className="flex-1">
        {/* ── 主視覺：左文字、右牌卡 ── */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-20 pt-8 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-28 lg:pt-14">
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-3 text-xs tracking-[0.25em] text-ink/60">
              <span aria-hidden className="h-4 w-px rotate-[-25deg] bg-terra" />
              你的個人食譜集
              <span aria-hidden className="h-4 w-px rotate-[25deg] bg-terra" />
            </p>
            <h1 className="mt-6 text-[26px] font-bold leading-[1.5] tracking-[0.08em] sm:text-4xl sm:tracking-[0.14em] md:text-5xl md:leading-[1.4]">
              把想再做一次的料理，
              <br />
              整理成<span className="text-terra">有序</span>的食譜本。
            </h1>
            <p className="mt-4 text-[10px] tracking-[0.45em] text-ink/45">A RECIPE BOOK OF YOUR OWN</p>
            <p className="mx-auto mt-8 max-w-md text-[15px] leading-8 tracking-[0.1em] text-ink/70 lg:mx-0">
              食序收藏你的家常味，依分類、標籤整齊排好。不知道今天吃什麼的時候，翻一張牌就有答案。
            </p>
            <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start">
              <StartButton />
              <a href="#features" className="border-b border-ink/30 pb-0.5 text-xs tracking-[0.25em] text-ink/60 transition-colors hover:border-terra hover:text-terra">
                看看有什麼功能
              </a>
            </div>
          </div>

          {/* 牌卡疊 */}
          <div aria-hidden className="relative mx-auto h-[340px] w-full max-w-[420px] sm:h-[400px]">
            {heroCards.map((r, i) => {
              const pose = [
                "left-0 top-6 -rotate-[8deg]",
                "right-0 top-0 rotate-[6deg]",
                "left-1/2 top-16 -translate-x-1/2 rotate-[-1deg] z-10",
              ][i];
              return (
                <div
                  key={r.slug}
                  className={`absolute w-[62%] rounded-[22px] bg-cream p-2.5 shadow-[0_30px_60px_-30px_rgba(43,42,40,0.55),0_10px_22px_-14px_rgba(43,42,40,0.25)] ring-1 ring-ink/10 ${pose}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[14px]" style={{ backgroundColor: r.tone }}>
                    <Image src={r.photo} alt="" fill sizes="260px" className="object-cover" priority={i === 2} />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-cream/90 px-2.5 py-1 text-[9px] font-medium tracking-[0.3em] text-ink/70">
                      No.{pad(recipes.indexOf(r) + 1)}
                    </span>
                  </div>
                  <div className="px-2 pb-2 pt-3">
                    <p className="text-[9px] tracking-[0.4em] text-terra">{i === 2 ? "TODAY'S PICK" : r.category}</p>
                    <p className="mt-1 truncate text-[15px] font-bold tracking-[0.12em]">{r.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── 功能 ── */}
        <section id="features" className="scroll-mt-6">
          <Wave position="top" grain />
          <div className="relative bg-latte">
            <PaperTexture variant="today" />
            <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-24">
              <SectionTitle kicker="食序能做什麼" title="六個小功能" highlight="功能" en="FEATURES" />
              <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {features.map((f) => (
                  <div key={f.title} className="rounded-3xl bg-cream px-7 py-8 ring-1 ring-ink/[0.06]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-latte text-ink/75">
                      <svg aria-hidden viewBox="0 0 32 32" className="h-7 w-7">
                        {f.icon}
                      </svg>
                    </span>
                    <h3 className="mt-5 text-lg font-bold tracking-[0.15em]">{f.title}</h3>
                    <p className="mt-3 text-[13px] leading-7 tracking-[0.08em] text-ink/65">{f.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Wave position="bottom" grain />
        </section>

        {/* ── 一份食譜長這樣 ── */}
        <section id="sample" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 pt-20 md:px-10 md:pt-24">
          <SectionTitle kicker="收藏的時候，記下這些" title="一份食譜長這樣" highlight="食譜" en="RECIPE PAGE" />
          <div className="mt-14">
            <RecipeSample />
          </div>
        </section>

        {/* ── 三步驟 ── */}
        <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 pb-24 pt-20 md:px-10 md:pt-24">
          <SectionTitle kicker="今天就能開始" title="三個步驟" highlight="步驟" en="HOW IT WORKS" />
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s) => (
              <li key={s.no} className="text-center">
                <span className="text-[40px] font-bold leading-none tracking-[0.1em] text-terra/80">{s.no}</span>
                <span aria-hidden className="mx-auto mt-4 block h-px w-10 bg-ink/20" />
                <h3 className="mt-4 text-lg font-bold tracking-[0.2em]">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-[13px] leading-7 tracking-[0.08em] text-ink/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 關於食序：介紹 → 值得收藏的味道 → 食譜本預覽 → 開始體驗 ── */}
        <section id="about" className="scroll-mt-6">
          <Wave position="top" grain />
          <div className="relative bg-latte">
            <PaperTexture variant="journal" />
            <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-24">
              {/* 介紹 */}
              <div className="mx-auto max-w-3xl text-center">
                <Logo className="mx-auto h-20 w-auto opacity-90" />
                <p className="mt-10 text-lg leading-9 tracking-[0.15em] text-ink/80 md:text-xl md:leading-10">
                  「食」是每天的三餐，
                  <br />
                  「序」是把它們好好排列的方式。
                </p>
                <p className="mx-auto mt-6 max-w-xl text-sm leading-8 tracking-[0.1em] text-ink/60">
                  每個家都有幾道說不出食譜、卻一直記得的味道。食序想做的，就是替這些味道找一個好好收著的地方。
                </p>
              </div>

              {/* 哪些味道值得收藏：像貼在冰箱上的拍立得 */}
              <div className="mt-24">
                <SubTitle kicker="哪些味道值得收藏" title="你的食譜本，從這些開始" />
                <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
                  {memories.map((m, i) => (
                    <figure
                      key={m.title}
                      className={`relative bg-cream p-2.5 pb-5 shadow-[0_18px_36px_-22px_rgba(43,42,40,0.55)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 md:p-3 md:pb-6 ${m.tilt}`}
                    >
                      {/* 紙膠帶 */}
                      <span
                        aria-hidden
                        className={`absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 ${i % 2 ? "rotate-[5deg] bg-ai/15" : "-rotate-[4deg] bg-terra/25"}`}
                      />
                      <div className="relative aspect-square overflow-hidden bg-latte">
                        <Image src={m.photo} alt="" fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover sepia-[0.15]" />
                      </div>
                      <figcaption className="px-1 pt-4 text-center">
                        <p className="text-[15px] font-bold tracking-[0.12em] md:text-base">{m.title}</p>
                        <p className="mt-2 text-xs leading-6 tracking-[0.06em] text-ink/60">{m.text}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              {/* 結尾 */}
              <div className="mt-28 text-center">
                <p className="text-xl font-bold tracking-[0.2em] md:text-2xl">
                  今天吃什麼？翻開<span className="text-terra">食序</span>看看。
                </p>
                <div className="mt-10">
                  <StartButton />
                </div>
              </div>
            </div>
          </div>
          <Wave position="bottom" grain />
        </section>
      </main>

      {/* ── 頁尾 ── */}
      <footer className="mx-auto w-full max-w-5xl px-6 pb-12 pt-16 text-center">
        <Logo className="mx-auto h-12 w-auto" />
        <p className="mt-4 text-[11px] tracking-[0.3em] text-ink/50">一個人的家常食譜收藏</p>
        <p className="mt-6 text-[10px] tracking-[0.2em] text-ink/35">Copyright © 2026 FOODFOLIO. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
