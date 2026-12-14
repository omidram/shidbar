"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { EnamadSeal } from "@/components/shidbar/enamad";
import { api, formatApiError } from "@/lib/api";

export default function Page() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      await api("/shidbar/login", { method: "POST", body: JSON.stringify({ username, password }) });
      window.location.replace("/panel");
    } catch (error) {
      toast.error(formatApiError(error, "ورود انجام نشد"));
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top,#123a73_0%,#101826_42%,#f4f7fb_42%)] px-4 py-10 text-slate-900" style={{ colorScheme: "light" }}>
      <div className="grid w-full max-w-md justify-items-center gap-6">
      <form className="w-full rounded-3xl border border-[#e0b15a]/30 bg-white p-8 shadow-[0_20px_50px_rgba(16,24,38,0.18)]" onSubmit={(event) => void onSubmit(event)}>
        <Link href="/" className="inline-flex">
          <img src="/shidro-logo.png" alt="شیدرو" className="h-20 w-auto object-contain" />
        </Link>
        <h1 className="mt-4 text-3xl font-black">ورود به شیدرو</h1>
        <p className="mt-2 text-sm leading-7 text-slate-500">مدیر و طرف‌های قرارداد با نام کاربری و رمزی که برایشان ساخته شده وارد می‌شوند.</p>
        <label className="mt-6 block text-sm font-bold">
          نام کاربری
          <input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-normal" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required />
        </label>
        <label className="mt-4 block text-sm font-bold">
          رمز عبور
          <input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-normal" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
        </label>
        <button type="submit" disabled={loading} className="mt-6 w-full rounded-xl bg-[#0c4da2] py-3 font-black text-white shadow-[0_10px_24px_rgba(12,77,162,0.35)] hover:bg-[#1560c4] disabled:opacity-70">
          {loading ? "در حال ورود…" : "ادامه"}
        </button>
      </form>
      <EnamadSeal />
      </div>
    </main>
  );
}
