import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../_components/site-chrome";
import ShoppingList from "../_components/shopping-list";
import { SectionHeading } from "../_components/ui";

export const metadata: Metadata = { title: "採買清單｜食序" };

/** 採買清單分頁：依食譜分組，買好一樣勾一樣（清單存在這台裝置的瀏覽器裡） */
export default function ShoppingPage() {
  return (
    <div className="site-page flex flex-1 flex-col">
      <SiteHeader divider={false} />
      <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 pb-16 pt-1 sm:px-6 lg:px-8 lg:pt-4">
        <SectionHeading title="採買清單" en="SHOPPING LIST" />
        <p className="mt-3 text-sm leading-7 tracking-[0.1em] text-ink/60">去市場前打開來看，買好一樣勾一樣。</p>
        <ShoppingList />
      </main>
      <SiteFooter />
    </div>
  );
}
