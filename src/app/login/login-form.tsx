"use client";

import { useState, type FormEvent } from "react";

type Mode = "login" | "register";

const field =
  "w-full border-b border-ink/25 bg-transparent py-2.5 text-sm tracking-[0.08em] outline-none transition-colors placeholder:text-ink/30 focus:border-ink";

/** 登入／註冊表單（介面版，尚未串接帳號系統） */
export default function LoginForm() {
  const [mode, setMode] = useState<Mode>("login");
  const [notice, setNotice] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setNotice("登入功能即將開放，目前尚未串接帳號系統。");
  };

  const isLogin = mode === "login";

  return (
    <div className="w-full">
      {/* 登入／註冊切換 */}
      <div className="grid grid-cols-2 border-b border-ink/15" role="tablist">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m);
              setNotice("");
            }}
            className={`-mb-px border-b-2 pb-3 text-sm tracking-[0.3em] transition-colors ${
              mode === m ? "border-terra text-ink" : "border-transparent text-ink/40 hover:text-ink/70"
            }`}
          >
            {m === "login" ? "登入" : "註冊"}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="mt-8 space-y-6">
        {!isLogin && (
          <label className="block">
            <span className="text-[11px] tracking-[0.2em] text-ink/55">暱稱</span>
            <input type="text" name="name" required autoComplete="nickname" placeholder="想怎麼被稱呼？" className={field} />
          </label>
        )}
        <label className="block">
          <span className="text-[11px] tracking-[0.2em] text-ink/55">電子郵件</span>
          <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
        <label className="block">
          <span className="text-[11px] tracking-[0.2em] text-ink/55">密碼</span>
          <input
            type="password"
            name="password"
            required
            minLength={8}
            autoComplete={isLogin ? "current-password" : "new-password"}
            placeholder="至少 8 個字元"
            className={field}
          />
        </label>

        {isLogin && (
          <div className="flex items-center justify-between text-xs tracking-[0.1em] text-ink/55">
            <label className="flex items-center gap-2">
              <input type="checkbox" name="remember" className="accent-terra" />
              保持登入
            </label>
            <button type="button" onClick={() => setNotice("忘記密碼功能即將開放。")} className="hover:text-terra">
              忘記密碼？
            </button>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-ai py-3.5 text-sm tracking-[0.4em] text-cream transition-colors hover:bg-terra"
        >
          {isLogin ? "登入" : "建立帳號"}
        </button>
      </form>

      <div className="my-7 flex items-center gap-4 text-[10px] tracking-[0.3em] text-ink/35">
        <span className="h-px flex-1 bg-ink/15" />或<span className="h-px flex-1 bg-ink/15" />
      </div>

      <button
        type="button"
        onClick={() => setNotice("Google 登入即將開放。")}
        className="flex w-full items-center justify-center gap-3 border border-ink/20 bg-cream py-3 text-sm tracking-[0.15em] text-ink/75 transition-colors hover:border-ink/50"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4">
          <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
          <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.7-4.9h-4v3.1A12 12 0 0 0 12 24z" />
          <path fill="#FBBC05" d="M5.3 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9l4-3.1z" />
          <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
        </svg>
        使用 Google 帳號{isLogin ? "登入" : "註冊"}
      </button>

      <p role="status" aria-live="polite" className="mt-6 min-h-5 text-center text-xs tracking-[0.1em] text-terra">
        {notice}
      </p>
    </div>
  );
}
