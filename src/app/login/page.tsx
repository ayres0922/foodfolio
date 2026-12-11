import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../_components/site-chrome";
import { SectionTitle, Wave } from "../_components/ui";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "登入｜食序",
};

export default function LoginPage() {
  return (
    <div className="site-page flex flex-1 flex-col">
      {/* 下方直接接米色波浪，不需要分隔線 */}
      <SiteHeader divider={false} />

      <main className="flex-1">
        <Wave position="top" />
        <section className="bg-latte px-6 pb-20 pt-12">
          <SectionTitle kicker="收藏自己的食譜本" title="會員登入" highlight="登入" en="SIGN IN" as="h1" />
          <div className="mx-auto mt-12 max-w-md bg-cream px-8 py-10 shadow-[0_24px_50px_-30px_rgba(43,42,40,0.4)] md:px-12">
            <LoginForm />
          </div>
          <p className="mx-auto mt-8 max-w-md text-center text-[11px] leading-6 tracking-[0.1em] text-ink/50">
            登入後可以收藏喜歡的食譜、記錄自己的隨筆。
          </p>
        </section>
        <Wave position="bottom" />
      </main>

      <SiteFooter />
    </div>
  );
}
