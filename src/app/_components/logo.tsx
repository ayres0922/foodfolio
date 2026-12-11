type LogoProps = {
  /** dark：淺底用深咖啡字；light：深底用米白字 */
  variant?: "dark" | "light";
  className?: string;
  /** 舊版用 next/image 時的預先載入；現在整個 Logo 是一張 SVG，保留參數相容 */
  priority?: boolean;
};

/**
 * 食序 Logo：手寫字標「食序」＋下方英文「FOODFOLIO」與兩側細橫線，全部同一個顏色。
 * 整個 Logo 是一張 SVG（手寫字是原本去背的圖），用 className 的高度或寬度就能等比例縮放。
 */
export default function Logo({ variant = "dark", className = "h-16 w-auto" }: LogoProps) {
  const ink = variant === "dark" ? "#2b2a28" : "#fdfcfa";
  return (
    <svg viewBox="0 0 841 560" role="img" aria-label="食序 FOODFOLIO" className={className}>
      {/* 手寫字標 */}
      <image href={variant === "dark" ? "/logo.png" : "/logo-light.png"} x="40" y="0" width="761" height="403" />

      {/* 英文裝飾：— FOODFOLIO — */}
      <g>
        <line x1="40" y1="498" x2="140" y2="498" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        <text
          x="420"
          y="520"
          textAnchor="middle"
          fill={ink}
          fontSize="62"
          fontWeight="500"
          style={{ letterSpacing: "0.32em", fontFamily: "var(--font-sans)" }}
        >
          {/* 字距會加在最後一個字後面，用 dx 往右補回一半讓字置中 */}
          <tspan dx="10">FOODFOLIO</tspan>
        </text>
        <line x1="701" y1="498" x2="801" y2="498" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
