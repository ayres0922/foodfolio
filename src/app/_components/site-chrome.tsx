import Link from "next/link";
import Logo from "./logo";
import { nav } from "./nav-data";
import { SideNav, TabBar } from "./nav-links";
import PaperTexture from "./paper-texture";
import { recipes } from "@/data/recipes";

export { nav };

/** 登入用的圓形頭像圖示 */
function Avatar({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-latte text-ink/45 ring-1 ring-ink/10 ${className}`}>
      <svg aria-hidden viewBox="0 0 20 20" className="h-1/2 w-1/2">
        <circle cx="10" cy="6.5" r="3.5" fill="currentColor" />
        <path d="M3 18c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5Z" fill="currentColor" />
      </svg>
    </span>
  );
}

/**
 * 頁首：
 * - 電腦版（lg 以上）：固定的左側欄（Logo、選單）＋ 右上角登出
 * - 手機版：Logo 在左、登出在右，底部固定導覽列
 * 版面左側／底部的留白在每一頁根元素的 site-page（globals.css）。
 * divider：底部加一條分隔線（首頁、登入頁關掉）。
 */
export function SiteHeader({ divider = true }: { divider?: boolean } = {}) {
  return (
    <>
      {/* ── 電腦版左側欄 ── */}
      <aside data-shell className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col overflow-y-auto bg-latte px-6 pb-8 pt-10 lg:flex xl:w-72">
        <PaperTexture variant="today" />
        <div className="relative flex flex-1 flex-col">
          <Link href="/app" className="block px-3" aria-label="食序 食譜本">
            <Logo className="h-20 w-auto" />
          </Link>
          <p className="mt-3 px-3 text-[11px] tracking-[0.25em] text-ink/55">
            家常食譜收藏・收錄 {String(recipes.length).padStart(2, "0")} 道
          </p>

          <div className="mt-12">
            <SideNav />
          </div>

          {/* 側欄底部的小字 */}
          <div className="mt-auto px-3 pt-12">
            <span aria-hidden className="block h-px w-10 bg-terra" />
            <p className="mt-4 text-[13px] leading-7 tracking-[0.3em] text-ink/55">
              一個人的
              <br />
              家常食譜收藏
            </p>
            <p className="mt-2 text-[10px] tracking-[0.45em] text-ink/35">SINCE 2026</p>
          </div>
        </div>
      </aside>

      {/* ── 電腦版頂部：右上角登出（還沒串接帳號，先回到 landing page） ── */}
      <header className="relative z-20 hidden items-center justify-end px-8 pb-2 pt-6 lg:flex">
        <Link href="/" className="group flex shrink-0 items-center gap-3 text-[13px] tracking-[0.2em] text-ink/70 transition-colors hover:text-terra">
          <Avatar />
          登出
        </Link>
      </header>

      {/* ── 手機版頁首 ── */}
      <header className="relative z-20 lg:hidden">
        <div className="flex items-center justify-between px-4 pb-3 pt-5">
          <Link href="/app" className="flex h-14 items-center" aria-label="食序 食譜本">
            <Logo className="h-14 w-auto" />
          </Link>
          <Link href="/" aria-label="登出" className="flex h-11 items-center gap-2 rounded-full pl-1.5 pr-3.5 text-xs tracking-[0.15em] text-ink/65 ring-1 ring-ink/10 transition-colors hover:text-terra">
            <Avatar className="h-8 w-8" />
            登出
          </Link>
        </div>
      </header>

      {divider && (
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
          <hr className="border-ink/15" />
        </div>
      )}

      {/* ── 手機版底部導覽列 ── */}
      <TabBar />
    </>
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
          <Logo className="mx-auto h-12 w-auto" />
        </Link>
        <p className="mt-4 text-[11px] tracking-[0.3em] text-ink/50">一個人的家常食譜收藏</p>
        <p className="mt-6 text-[10px] tracking-[0.2em] text-ink/35">Copyright © 2026 FOODFOLIO. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
