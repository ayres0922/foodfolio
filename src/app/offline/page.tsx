import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../_components/site-chrome";
import { OutlineButton, SectionTitle } from "../_components/ui";

export const metadata: Metadata = {
  title: "目前離線｜食序",
  robots: { index: false },
};

/** 沒有網路、而且這一頁之前沒看過時，Service Worker 會顯示這一頁 */
export default function OfflinePage() {
  return (
    <div className="site-page flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-24 text-center md:px-10">
        <SectionTitle kicker="暫時連不上網路" title="目前離線" highlight="離線" en="OFFLINE" />
        <p className="mx-auto mt-10 max-w-md text-sm leading-8 tracking-[0.12em] text-ink/75">
          這一頁還沒有存在手機裡。之前看過的食譜和隨筆，離線時仍然可以打開；恢復連線後，再回來看看吧。
        </p>
        <div className="mt-12">
          <OutlineButton href="/app">回到食譜本</OutlineButton>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
