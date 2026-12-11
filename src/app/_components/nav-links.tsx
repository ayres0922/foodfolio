"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { nav } from "./nav-data";
import { useShopping } from "./shopping-store";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** 選單圖示：食譜＝書、隨筆＝筆、採買清單＝推車 */
export const navIcons: Record<string, ReactNode> = {
  recipes: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-[22px] w-[22px]">
      <path {...stroke} d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Zm0 0V20" />
    </svg>
  ),
  journal: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-[22px] w-[22px]">
      <path {...stroke} d="M14.5 5.5 18.5 9.5M4 20l1-4.5L16 4.5a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.5 19 4 20ZM13 20h7" />
    </svg>
  ),
  shopping: (
    <svg aria-hidden viewBox="0 0 24 24" className="h-[22px] w-[22px]">
      <path {...stroke} d="M3 4.5h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.4-1.1L20.5 8H6.1" />
      <circle cx="9.5" cy="19.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  ),
};

/** 現在在哪一個分頁：依網址判斷 */
function useActiveSection() {
  const pathname = usePathname();
  if (pathname.startsWith("/journal")) return "journal";
  if (pathname.startsWith("/shopping")) return "shopping";
  if (pathname === "/app" || pathname.startsWith("/recipes") || pathname.startsWith("/tags")) return "recipes";
  return null;
}

/** 採買清單還沒買的數量（顯示在選單上的小數字） */
function useShoppingLeft() {
  return useShopping().filter((i) => !i.done).length;
}

/** 電腦版左側欄的選單 */
export function SideNav() {
  const active = useActiveSection();
  const left = useShoppingLeft();
  return (
    <nav aria-label="主選單" className="flex flex-col gap-2">
      {nav.map((link) => {
        const on = link.id === active;
        return (
          <Link
            key={link.id}
            href={link.href}
            aria-current={on ? "true" : undefined}
            className={`flex h-12 items-center gap-4 rounded-full px-5 text-[15px] tracking-[0.15em] transition-colors ${
              on ? "bg-ink/[0.07] font-medium text-ink" : "text-ink/70 hover:bg-ink/[0.04] hover:text-terra"
            }`}
          >
            <span className={on ? "text-terra" : ""}>{navIcons[link.id]}</span>
            {link.label}
            {link.id === "shopping" && left > 0 && (
              <span className="ml-auto rounded-full bg-terra px-2 py-0.5 text-[11px] font-medium leading-none tracking-normal text-white">{left}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

/** 手機版底部導覽列 */
export function TabBar() {
  const active = useActiveSection();
  const left = useShoppingLeft();
  return (
    <nav
      aria-label="主選單"
      className="fixed inset-x-0 bottom-0 z-40 rounded-t-3xl border-t border-ink/10 bg-cream/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-20px_rgba(43,42,40,0.35)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-3">
        {nav.map((link) => {
          const on = link.id === active;
          return (
            <li key={link.id}>
              <Link
                href={link.href}
                aria-current={on ? "true" : undefined}
                className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] tracking-[0.1em] transition-colors ${
                  on ? "font-medium text-terra" : "text-ink/55 hover:text-terra"
                }`}
              >
                <span className="relative">
                  {navIcons[link.id]}
                  {link.id === "shopping" && left > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-terra px-1 text-[10px] font-medium leading-none tracking-normal text-white">
                      {left}
                    </span>
                  )}
                </span>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
