import Link from "next/link";
import { useId, type ReactNode } from "react";

/** 標題：＼ 引言 ／ ＋ 局部橘色強調 ＋ 英文小字，置中 */
export function SectionTitle({
  kicker,
  title,
  highlight,
  en,
  as: Tag = "h2",
}: {
  kicker: string;
  title: string;
  highlight?: string;
  en: string;
  as?: "h1" | "h2";
}) {
  const at = highlight ? title.indexOf(highlight) : -1;
  return (
    <div className="text-center">
      <p className="inline-flex items-center gap-3 text-xs tracking-[0.25em] text-ink/60">
        <span aria-hidden className="h-4 w-px rotate-[-25deg] bg-terra" />
        {kicker}
        <span aria-hidden className="h-4 w-px rotate-[25deg] bg-terra" />
      </p>
      <Tag className="mt-4 text-[28px] font-bold tracking-[0.3em] pl-[0.3em] md:text-[32px]">
        {at < 0 ? (
          title
        ) : (
          <>
            {title.slice(0, at)}
            <span className="text-terra">{highlight}</span>
            {title.slice(at + highlight!.length)}
          </>
        )}
      </Tag>
      <p className="mt-3 text-[10px] tracking-[0.45em] pl-[0.45em] text-ink/40">{en}</p>
    </div>
  );
}

/** 首頁區塊標題：葉子＋標題＋英文小字靠左，右邊可放一個動作 */
export function SectionHeading({ title, en, action }: { title: string; en: string; action?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="flex items-center gap-3">
        <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-terra/80 lg:h-7 lg:w-7">
          <path d="M4 20C4 10.5 9.5 4.5 20 4c0 10.5-6 16-16 16Z" fill="currentColor" opacity={0.85} />
          <path d="M4 20c4-4.5 7.5-8 11.5-11" fill="none" stroke="#fdfcfa" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        <span className="text-[22px] font-bold tracking-[0.2em] lg:text-[26px]">{title}</span>
        <span className="mt-1.5 text-[10px] tracking-[0.4em] text-ink/40">{en}</span>
      </h2>
      {action}
    </div>
  );
}

const WAVE_PATH = "M0 40 C 240 8, 480 8, 720 28 S 1200 56, 1440 20 L1440 56 L0 56 Z";

/**
 * 波浪分界：放在色帶上緣（top）或下緣（bottom）。
 * grain：疊上和 PaperTexture 一樣的細顆粒，跟有紋理的色帶接起來才不會看到接縫。
 */
export function Wave({
  position,
  className = "text-latte",
  grain = false,
}: {
  position: "top" | "bottom";
  className?: string;
  grain?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      className={`block h-8 w-full md:h-14 ${position === "bottom" ? "rotate-180" : ""} ${className}`}
    >
      <path d={WAVE_PATH} fill="currentColor" />
      {grain && (
        <>
          <defs>
            <filter id={`g${id}`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} stitchTiles="stitch" />
              <feColorMatrix values="0 0 0 0 0.17 0 0 0 0 0.16 0 0 0 0 0.15 0 0 0 0.55 0" />
            </filter>
            <clipPath id={`c${id}`}>
              <path d={WAVE_PATH} />
            </clipPath>
          </defs>
          <rect width="1440" height="56" filter={`url(#g${id})`} clipPath={`url(#c${id})`} opacity={0.07} />
        </>
      )}
    </svg>
  );
}

/** 外框長方形按鈕，前面加「›」 */
export function OutlineButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-w-56 items-center justify-center gap-3 border border-ai/70 px-8 py-4 text-[13px] tracking-[0.25em] text-ai transition-colors hover:bg-ai hover:text-cream"
    >
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">›</span>
      {children}
    </Link>
  );
}
