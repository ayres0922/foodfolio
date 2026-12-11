/**
 * 紙張質感：很淡的細顆粒；隨筆區另外加上手繪橫線（像筆記本的格線）。
 * 放在色帶裡（父層要 relative），不擋內容、不能點。
 */

const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// 細顆粒：SVG 雜訊濾鏡做成可重複的小圖，不需要額外圖檔
const GRAIN = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.17 0 0 0 0 0.16 0 0 0 0 0.15 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`,
);

// 手繪橫線：一塊 720×96 的圖裡畫兩條起伏不同的線，上下左右重複鋪開。
// 每條線頭尾都在同一高度，左右接起來看不出斷點；顏色用墨色、很淡
const RULED = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='720' height='96'><g fill='none' stroke='#2b2a28' stroke-opacity='0.09' stroke-width='1' stroke-linecap='round'><path d='M0 47c90-2.5 170 2 260 0.5s200-3 280-0.5 120 1.5 180 0'/><path d='M0 95c120 1.5 210-2.5 330-1s180 2.5 260 1 90-1 130 0'/></g></svg>`,
);

export default function PaperTexture({ variant, className = "" }: { variant: "today" | "journal"; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* 顆粒：很淡，只增加紙感 */}
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: GRAIN }} />

      {/* 隨筆：手繪橫線，從色帶頂端往下鋪 */}
      {variant === "journal" && (
        <div className="absolute inset-0" style={{ backgroundImage: RULED, backgroundPosition: "center 12px" }} />
      )}
    </div>
  );
}
