import RecipeGrid from "../_components/recipe-grid";
import { SiteFooter, SiteHeader } from "../_components/site-chrome";
import Today from "../_components/today";

/** 食譜分頁：最上面是今日翻牌，下面是全部食譜 */
export default function RecipesHome() {
  return (
    <div className="site-page flex flex-1 flex-col">
      <SiteHeader divider={false} />

      <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 pb-16 pt-1 sm:px-6 lg:px-8 lg:pt-4">
        {/* ── 今日餐桌 ── */}
        <Today />

        {/* ── 食譜 ── */}
        <section id="recipes" className="mt-10 scroll-mt-4 lg:mt-14">
          <RecipeGrid />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
