import type { Metadata } from "next";
import JournalList from "../_components/journal-list";
import { SiteFooter, SiteHeader } from "../_components/site-chrome";
import { SectionHeading } from "../_components/ui";
import { journal } from "@/data/journal";

export const metadata: Metadata = {
  title: "餐桌隨筆｜食序",
  description: "做好的那一餐，配上照片和幾句心得。",
};

/** 隨筆分頁：全部隨筆，可依年份篩選，依月份分組、由新到舊 */
export default function JournalPage() {
  return (
    <div className="site-page flex flex-1 flex-col">
      <SiteHeader divider={false} />

      <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 pb-16 pt-1 sm:px-6 lg:px-8 lg:pt-4">
        <SectionHeading
          title="餐桌隨筆"
          en="JOURNAL"
          action={<span className="shrink-0 pb-1 text-[11px] tracking-[0.2em] text-ink/50">共 {String(journal.length).padStart(2, "0")} 篇</span>}
        />
        <p className="mt-3 text-sm leading-7 tracking-[0.1em] text-ink/60">做好的那一餐，配上照片和幾句心得，留下只屬於自己的味道記憶。</p>

        <JournalList entries={journal} />
      </main>

      <SiteFooter />
    </div>
  );
}
