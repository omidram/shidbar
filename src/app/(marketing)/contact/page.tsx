"use client";

import { useState } from "react";
import { toast } from "sonner";
import { api, formatApiError } from "@/lib/api";
import { OFFICE_ADDRESS, OFFICE_PHONE, SLOGAN, SUPPORT_PHONES, WAREHOUSE_ADDRESS } from "@/lib/support-phones";

export default function Page() {
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", company: "", cargoType: "", volume: "", destination: "", message: "" });

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSending(true);
    try {
      const message = [
        `نوع کالا: ${form.cargoType}`,
        `حجم تقریبی بار: ${form.volume}`,
        `مقصد: ${form.destination}`,
        form.message.trim(),
      ]
        .filter(Boolean)
        .join("\n");
      await api("/shidbar/inquiries", {
        method: "POST",
        body: JSON.stringify({ name: form.name, phone: form.phone, company: form.company, message }),
      });
      toast.success("درخواست ثبت شد");
      setForm({ name: "", phone: "", company: "", cargoType: "", volume: "", destination: "", message: "" });
    } catch (error) {
      toast.error(formatApiError(error, "ثبت درخواست انجام نشد"));
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-sm font-bold text-[#8d6a2f]">{SLOGAN}</p>
      <h1 className="mt-2 text-4xl font-black text-[#172033]">تماس با ما</h1>
      <p className="mt-5 text-lg leading-9 text-slate-700">
        برای استعلام حمل جاده‌ای، بررسی شرایط انبارداری یا هماهنگی تحویل بار به انبار شورآباد، با شیدرو تماس بگیرید یا فرم زیر را تکمیل کنید. برای اینکه بتوانیم درخواستتان را بررسی کنیم، نوع کالا، حجم تقریبی بار و مقصد را بنویسید.
      </p>
      <div className="mt-6 grid gap-2 text-sm leading-7 text-slate-700">
        <p>دفتر: {OFFICE_ADDRESS}</p>
        <p>{WAREHOUSE_ADDRESS}</p>
        {SUPPORT_PHONES.map((phone) => (
          <a key={phone} href={`tel:${phone}`} className="font-bold text-[#0c4da2]">
            {phone}
          </a>
        ))}
        <p className="font-bold">شماره دفتر: {OFFICE_PHONE}</p>
      </div>
      <form className="mt-8 grid gap-3" onSubmit={(event) => void onSubmit(event)}>
        {[
          ["name", "نام"],
          ["phone", "تلفن"],
          ["company", "شرکت"],
          ["cargoType", "نوع کالا"],
          ["volume", "حجم تقریبی بار"],
          ["destination", "مقصد"],
        ].map(([key, label]) => (
          <label key={key} className="grid gap-1 text-sm font-bold">
            {label}
            <input
              className="rounded-xl border border-slate-300 px-3 py-2 font-normal"
              value={form[key as keyof typeof form]}
              onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
              required={key !== "company"}
            />
          </label>
        ))}
        <label className="grid gap-1 text-sm font-bold">
          توضیحات
          <textarea
            className="min-h-28 rounded-xl border border-slate-300 px-3 py-2 font-normal"
            value={form.message}
            onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          />
        </label>
        <button type="submit" disabled={sending} className="rounded-full bg-[#172033] px-4 py-3 font-bold text-[#f7f1e6]">
          {sending ? "در حال ارسال…" : "ارسال درخواست"}
        </button>
      </form>
    </main>
  );
}
