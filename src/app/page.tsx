import FlipCard from "./_components/flip-card";
import JournalList from "./_components/journal-list";
import Logo from "./_components/logo";
import PaperTexture from "./_components/paper-texture";
import RecipeGrid from "./_components/recipe-grid";
import { SiteFooter, SiteHeader } from "./_components/site-chrome";
import { OutlineButton, SectionTitle, Wave } from "./_components/ui";
import { journal } from "@/data/journal";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader divider={false} />

      <main className="flex-1">
        {/* ── 今日餐桌：米色色帶，左文字、右翻牌 ── */}
        <section id="today" className="scroll-mt-4">
          <Wave position="top" grain />
          <div className="relative bg-latte">
            {/* 紙張顆粒＋少量手繪線點 */}
            <PaperTexture variant="today" />
            {/* 左側直書小字 */}
            <div aria-hidden className="absolute left-8 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
              <span className="text-[10px] tracking-[0.5em] text-ink/45 [writing-mode:vertical-rl]">SINCE 2026</span>
              <span className="h-16 w-px bg-ink/30" />
            </div>

            <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 md:grid-cols-2 md:px-10 md:py-20">
              <div className="flex justify-center">
                <div className="text-center">
                  <p className="inline-flex items-center gap-3 text-xs tracking-[0.25em] text-ink/60">
                    <span aria-hidden className="h-4 w-px rotate-[-25deg] bg-terra" />
                    今天吃什麼？
                    <span aria-hidden className="h-4 w-px rotate-[25deg] bg-terra" />
                  </p>
                  <h1 className="mt-5 text-5xl font-bold tracking-[0.2em] md:text-[56px]">
                    今日<span className="text-terra">餐桌</span>
                  </h1>
                  <p className="mt-4 text-[10px] tracking-[0.45em] text-ink/45">A LITTLE INSPIRATION FOR TODAY</p>
                  <p className="mx-auto mt-8 max-w-sm text-[15px] leading-8 tracking-[0.12em] text-ink/75">
                    從收藏的食譜中，翻出今天的料理靈感。
                  </p>
                  <div className="mt-6 flex justify-center gap-2">
                    <span className="rounded-full bg-terra px-3 py-1 text-[11px] tracking-[0.15em] text-white">隨機翻牌</span>
                    <span className="rounded-full bg-ai px-3 py-1 text-[11px] tracking-[0.15em] text-white">家常料理</span>
                  </div>
                  {/* 平板以上：按鈕在文字下方 */}
                  <div className="mt-10 hidden md:block">
                    <OutlineButton href="#recipes">瀏覽全部食譜</OutlineButton>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <FlipCard />
                {/* 手機：按鈕移到翻牌下方 */}
                <div className="mt-12 md:hidden">
                  <OutlineButton href="#recipes">瀏覽全部食譜</OutlineButton>
                </div>
              </div>
            </div>
          </div>
          <Wave position="bottom" grain />
        </section>

        {/* ── 食譜 ── */}
        <section id="recipes" className="mx-auto w-full max-w-6xl scroll-mt-4 px-6 pb-24 pt-20 md:px-10">
          <SectionTitle kicker="收藏的家常味" title="食譜" highlight="譜" en="RECIPES" />
          <RecipeGrid />
        </section>

        {/* ── 隨筆：色帶只墊在照片上半部 ── */}
        <section id="journal" className="relative scroll-mt-4 pb-24">
          <div aria-hidden className="absolute inset-x-0 top-0 h-[62%] bg-latte">
            <PaperTexture variant="journal" />
          </div>
          <div className="relative mx-auto max-w-6xl px-6 pt-20 md:px-10">
            <SectionTitle kicker="做好的那一餐" title="餐桌隨筆" highlight="隨筆" en="JOURNAL" />
            {/* 三篇以內並排；超過三篇自動改成左右箭頭切換 */}
            <JournalList entries={journal} />
          </div>
        </section>

        {/* ── 關於：全部置中 ── */}
        <section id="about" className="mx-auto w-full max-w-5xl scroll-mt-4 px-6 pb-28 md:px-10">
          <div className="border-t border-ink/15 pt-24">
            <SectionTitle kicker="食序是什麼" title="關於食序" highlight="食序" en="ABOUT" />
            <Logo className="mx-auto mt-12 h-16 w-auto opacity-90" />
            <div className="mx-auto mt-10 max-w-xl space-y-4 text-center text-sm leading-8 tracking-[0.12em] text-ink/75">
              <p>「食」是每天的三餐，「序」是把它們好好排列的方式。</p>
              <p>這裡沒有複雜的技法，只有一個喜歡下廚的人，慢慢累積起來的家常味道。</p>
              <p>有些是外婆的老味道，有些是旅行時記下來的，有些只是某個下雨天，冰箱裡剛好有的東西。</p>
            </div>
            <div className="mt-12 text-center">
              <OutlineButton href="#recipes">翻閱食序的食譜</OutlineButton>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
