"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo from "./logo";

type NavLink = { href: string; label: string };

/** 捲過頁首這段距離後，往上滑才出現頂欄 */
const SHOW_AFTER = 200;
/** 小於這個捲動量不算方向改變，避免手指微動就閃爍 */
const JITTER = 6;

/**
 * 手機版精簡頂欄（md 以上不顯示）：
 * 往下滑看內容時藏起來；往上滑時從頂端滑出，左邊小 Logo、右邊漢堡按鈕，點開是大顆好點的選單。
 */
export default function MobileNav({ links }: { links: NavLink[] }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const diff = y - lastY.current;
      if (y < SHOW_AFTER) {
        // 回到頁首附近：原本的頁首就看得到，不需要頂欄
        setVisible(false);
        setOpen(false);
      } else if (diff < -JITTER) {
        setVisible(true);
      } else if (diff > JITTER) {
        setVisible(false);
        setOpen(false);
      }
      if (Math.abs(diff) > JITTER) lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 選單打開時按 Esc 關閉
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const shown = visible || open;

  return (
    <div className="md:hidden">
      {/* 點選單外面的地方關閉 */}
      {open && <div className="fixed inset-0 z-40 bg-ink/15" onClick={() => setOpen(false)} aria-hidden />}

      <div
        // 藏起來時不能被點到、也不會被鍵盤選到
        inert={!shown}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out ${
          shown ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-ink/10 bg-background/90 px-5 backdrop-blur-md">
          <Link href="/" aria-label="食序 首頁" onClick={() => setOpen(false)} className="flex h-11 items-center">
            <Logo className="h-8 w-auto" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "關閉選單" : "開啟選單"}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-ink/75 transition-colors hover:text-terra"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5">
              {/* 三條線 ↔ 叉叉 */}
              <path
                d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* 展開的選單：每一項都做成整列可點、至少 52px 高 */}
        {open && (
          <nav id="mobile-menu" aria-label="主選單" className="border-b border-ink/10 bg-background px-5 pb-4 shadow-[0_16px_30px_-20px_rgba(43,42,40,0.4)]">
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-dashed border-ink/10">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-13 items-center justify-between text-[15px] tracking-[0.2em] text-ink/80 transition-colors hover:text-terra"
                  >
                    {link.label}
                    <span aria-hidden className="text-ink/30">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="mt-4 flex h-11 items-center justify-center gap-2 border border-ai/60 text-[13px] tracking-[0.25em] text-ai transition-colors hover:bg-ai hover:text-cream"
            >
              登入 / 註冊
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
}
