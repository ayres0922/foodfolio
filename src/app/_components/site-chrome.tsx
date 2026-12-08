import Link from "next/link";
import Logo from "./logo";
import MobileNav from "./mobile-nav";
import { recipes } from "@/data/recipes";

export const nav = [
  { href: "/#today", label: "今日餐桌" },
  { href: "/#recipes", label: "食譜" },
  { href: "/#journal", label: "隨筆" },
  { href: "/#about", label: "關於食序" },
];

/**
 * 頁首：Logo 置中，左右小字，選單在下方置中；淺色底、深色字，不放背景照片。
 * divider：底部加一條分隔線（首頁下方接波浪，所以關掉）。
 */
export function SiteHeader({ divider = true }: { divider?: boolean } = {}) {
  return (
    <div className="relative">
      {/* 手機：往上滑時出現的精簡頂欄 */}
      <MobileNav links={nav} />
    <header className="relative mx-auto w-full max-w-6xl px-6 pb-6 pt-10 md:px-10 md:pb-10 md:pt-14">
      <div className="grid grid-cols-1 items-center md:grid-cols-3">
        <p className="hidden text-[11px] tracking-[0.25em] text-ink/60 md:block">
          家常食譜收藏・收錄 {String(recipes.length).padStart(2, "0")} 道
        </p>
        <Link href="/" className="flex justify-center" aria-label="食序 首頁">
          <Logo className="h-14 w-auto md:h-16" priority />
        </Link>
        <div className="absolute right-6 top-10 flex items-center gap-5 text-[11px] tracking-[0.2em] text-ink/70 md:static md:justify-end">
          <Link href="/login" className="hidden transition-colors hover:text-terra md:inline">
            註冊
          </Link>
          <Link href="/login" className="inline-flex items-center gap-1.5 transition-colors hover:text-terra">
            <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5">
              <circle cx="10" cy="6.5" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M3 18c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            登入
          </Link>
        </div>
      </div>
      {/* 手機上每個選單項目上下加大可點範圍（約 44px 高），字的位置不變 */}
      <nav className="mt-5 flex flex-wrap items-center justify-center gap-x-7 pb-0 md:mt-8 md:gap-x-9 md:gap-y-2 md:pb-2">
        {nav.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="py-3 text-[13px] tracking-[0.2em] text-ink/80 transition-colors hover:text-terra md:py-0"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
      {divider && (
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
          <hr className="border-ink/15" />
        </div>
      )}
    </div>
  );
}

/** 頁尾：淺色、全部置中 */
export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <div className="mx-auto max-w-5xl border-t border-ink/15 px-6 pb-12 pt-12 text-center">
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs tracking-[0.2em] text-ink/65 transition-colors hover:text-terra"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="mt-10 inline-block" aria-label="食序 首頁">
          <Logo className="mx-auto h-10 w-auto" />
        </Link>
        <p className="mt-4 text-[11px] tracking-[0.3em] text-ink/50">一個人的家常食譜收藏</p>
        <p className="mt-6 text-[10px] tracking-[0.2em] text-ink/35">Copyright © 2026 FOODFOLIO. All Rights Reserved.</p>

        {/* 圖片授權標示 */}
        <p className="mx-auto mt-6 max-w-3xl text-[10px] leading-5 text-ink/35">
          圖片來源 Pexels：
          {recipes.map((r, i) => (
            <span key={r.slug}>
              {r.name}{" "}
              <a
                href={r.credit.source}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-2 hover:text-ink/70 hover:underline"
              >
                © {r.credit.author}
              </a>
              （{r.credit.license}）{i < recipes.length - 1 && "・"}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
