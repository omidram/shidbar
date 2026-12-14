"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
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
      window.location.replace("/shidbar/panel");
    } catch (error) {
      toast.error(formatApiError(error, "ورود انجام نشد"));
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f4f7fb] px-4 text-slate-900" style={{ colorScheme: "light" }}>
      <form className="w-full max-w-md rounded-3xl bg-white p-8 shadow" onSubmit={(event) => void onSubmit(event)}>
        <Link href="/shidbar" className="inline-flex">
          <img src="/shidro-logo.png" alt="شیدرو" className="h-16 w-auto rounded-lg bg-black object-contain" />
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
        <button type="submit" disabled={loading} className="mt-6 w-full rounded-xl bg-[#0c4da2] py-3 font-bold text-white">
          {loading ? "در حال ورود…" : "ادامه"}
        </button>
        <p className="mt-4 text-xs leading-6 text-slate-500">مدیر: admin / admin123</p>
      </form>
    </main>
  );
}
