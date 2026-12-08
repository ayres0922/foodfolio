import Link from "next/link";

/** 右下浮動按鈕：從內頁隨時回到首頁的列表（食譜、隨筆共用） */
export default function BackToList({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={`回到${label}`}
      className="group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-30 flex h-12 items-center gap-2 rounded-full bg-cream/85 px-4 text-ink/75 shadow-[0_10px_24px_-10px_rgba(43,42,40,0.45)] ring-1 ring-ink/10 backdrop-blur-sm transition-colors hover:bg-terra hover:text-white hover:ring-terra md:bottom-8 md:right-8 md:h-14 md:px-5"
    >
      {/* 清單圖示 */}
      <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4">
        <path d="M7 5h10M7 10h10M7 15h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="3.5" cy="5" r="1" fill="currentColor" />
        <circle cx="3.5" cy="10" r="1" fill="currentColor" />
        <circle cx="3.5" cy="15" r="1" fill="currentColor" />
      </svg>
      <span className="text-xs tracking-[0.2em]">{label}</span>
    </Link>
  );
}
