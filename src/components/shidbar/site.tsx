"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { groups, marketingNav, services, type NavItem } from "@/components/shidbar/catalog";
import { EnamadSeal } from "@/components/shidbar/enamad";
import { CONTRACT_PARTNERS, OFFICE_ADDRESS, OFFICE_PHONE, SLOGAN, SUPPORT_PHONES, WAREHOUSE_ADDRESS } from "@/lib/support-phones";

type Lang = "fa" | "en";

const copy = {
  fa: { blog: "وبلاگ", news: "اخبار", menu: "منو", submenu: "زیرمنو" },
  en: { blog: "Blog", news: "News", menu: "Menu", submenu: "Submenu" },
} as const;

const home = {
  fa: {
    kicker: SLOGAN,
    title: "بار از ثبت تا رسید مقصد، روی یک میز.",
    body: "شیدرو انبار و پخش را اجرا می‌کند و وضعیت هر بار را برای تأمین‌کننده روشن نگه می‌دارد: بیجک، موجودی، راننده و رسیدن به مقصد.",
    request: "درخواست خدمات",
    portal: "ورود طرف قرارداد",
    stepsTitle: "سه توقف، بدون جدول درهم",
    steps: [
      ["ثبت", "فاکتور، کارتن، مقصد و تاریخ ارسال روی فرم یا از اکسل وارد می‌شود و بیجک صادر می‌شود."],
      ["انبار", "بعد از تأیید دریافت، بار در موجودی است و می‌شود آن را با راننده و ماشین گروه کرد."],
      ["مقصد", "خروج از انبار رسید جدا دارد. فایل رسید راننده وضعیت را تمام می‌کند."],
    ],
    floor: "کف عملیات",
    desk: "میز هماهنگی",
    all: "همه",
    notesTitle: "چه چیزی در پنل دیده می‌شود",
    notes: [
      ["بیجک", "شماره بار و برگه A4 همان لحظه ثبت"],
      ["وضعیت", "جاری، در مسیر، رسیده"],
      ["صورت‌حساب", "فقط وقتی مدیر آن را صادر کرده باشد"],
    ],
  },
  en: {
    kicker: "Shidro, toward the destination",
    title: "From registration to proof of arrival, on one desk.",
    body: "Shidro runs the warehouse and the distribution, and keeps each supplier clear on the bijak, the stock, the driver and the arrival.",
    request: "Request a service",
    portal: "Supplier sign-in",
    stepsTitle: "Three stops, not one crowded table",
    steps: [
      ["Register", "Invoice, cartons, destination and ship date go in on the form or from a spreadsheet, and a bijak is issued."],
      ["Warehouse", "After receipt is confirmed, the load is stock and can be grouped with a driver and a vehicle."],
      ["Destination", "Leaving the warehouse has its own receipt. The driver’s file closes the load."],
    ],
    floor: "Operations floor",
    desk: "Coordination desk",
    all: "All",
    notesTitle: "What the panel shows",
    notes: [
      ["Bijak", "A load number and an A4 sheet at registration"],
      ["Status", "Current, on the road, arrived"],
      ["Invoice", "Only after an admin issues it"],
    ],
  },
} as const;

const LangContext = createContext<{ lang: Lang; t: (typeof copy)[Lang]; setLang: (lang: Lang) => void }>({
  lang: "fa",
  t: copy.fa,
  setLang: () => undefined,
});

export function useShidbarCopy() {
  return useContext(LangContext);
}

const posts = [
  {
    kind: "blog" as const,
    slug: "warehouse-care",
    title: "انبارش درست برای کالای پخش",
    body: "قبل از حرکت، هر بار باید در انبار شناسایی شود: نوع کالا، تعداد کارتن، مقصد و تاریخ ارسال. بیجک شیدرو همین مشخصات را روی یک برگه A4 نگه می‌دارد تا موجودی انبار با چیزی که تأمین‌کننده ثبت کرده یکی باشد.",
  },
  {
    kind: "blog" as const,
    slug: "3pl-4pl",
    title: "۳PL و ۴PL برای شرکت پخش",
    body: "۳PL کار انبار و حمل را انجام می‌دهد. ۴PL همان کار را برنامه‌ریزی و گزارش می‌کند. در شیدرو هر دو کنار هم هستند: انبار کالا را تحویل می‌گیرد و پنل به تأمین‌کننده می‌گوید بار کجای مسیر است.",
  },
  {
    kind: "blog" as const,
    slug: "bijak",
    title: "بیجک، رسید خروج و رسید مقصد",
    body: "بعد از ثبت بار بیجک صادر می‌شود. وقتی راننده و ماشین مشخص شد رسید تخصیص چاپ می‌شود. خروج از انبار رسید جدا دارد و نوع قرارداد همان تأمین‌کننده روی آن می‌آید. رسیدن به مقصد با فایل رسیدی که راننده داده و مدیر بارگذاری کرده بسته می‌شود.",
  },
  {
    kind: "news" as const,
    slug: "portal-open",
    title: "پنل تأمین‌کنندگان شیدرو باز شد",
    body: "تأمین‌کننده با نام کاربری و رمزی که مدیر ساخته وارد می‌شود. نمونه آزمایشی tamin1 است. ثبت بار، خروجی اکسل و پیگیری وضعیت از همین پنل انجام می‌شود.",
  },
  {
    kind: "news" as const,
    slug: "warehouse-shift",
    title: "تحویل بار به انبار مرکزی",
    body: "بارهای ثبت‌شده بعد از صدور بیجک به انبار می‌روند. تا وقتی مدیر دریافت در انبار را تأیید نکند، وضعیت برای تأمین‌کننده «ثبت شد» می‌ماند. بعد از تأیید، وضعیت «تحویل گرفته شده در انبار» می‌شود.",
  },
  {
    kind: "news" as const,
    slug: "delivery-proof",
    title: "رسید رسیدن به مقصد",
    body: "راننده برگه رسید را برای مدیر می‌فرستد. مدیر فایل را در پنل می‌گذارد و وضعیت بار «تمام شده» می‌شود. همان بار در فهرست به مقصد رسیده و، اگر صورت‌حساب صادر شده باشد، در فهرست صورت‌حساب‌ها دیده می‌شود.",
  },
];

export function findPost(kind: "blog" | "news", slug: string) {
  return posts.find((post) => post.kind === kind && post.slug === slug) ?? null;
}

function labelOf(item: { fa: string; en: string }, lang: Lang) {
  return item[lang];
}

function DesktopNav({ lang, open, setOpen }: { lang: Lang; open: string | null; setOpen: (href: string | null) => void }) {
  const pathname = usePathname();
  return (
    <nav className="mx-auto hidden w-full max-w-6xl flex-wrap items-center gap-1.5 px-4 py-2 lg:flex">
      {marketingNav().map((item) => (
        <div
          key={item.href}
          className="relative"
          onMouseEnter={() => setOpen(item.children ? item.href : null)}
          onMouseLeave={() => setOpen(null)}
        >
          <div className="flex items-center">
            <Link
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-[13px] font-bold leading-5 transition ${pathname === item.href ? "bg-[#0c4da2] text-white shadow-[0_6px_16px_rgba(12,77,162,0.28)]" : "text-[#172033] hover:bg-[#e0b15a]/20 hover:text-[#0c4da2]"}`}
            >
              {labelOf(item, lang)}
            </Link>
            {item.children ? (
              <button
                type="button"
                className="grid h-7 w-7 place-items-center rounded-full text-[#0c4da2] hover:bg-[#e0b15a]/25"
                aria-expanded={open === item.href}
                aria-label={`${labelOf(item, lang)}`}
                onClick={() => setOpen(open === item.href ? null : item.href)}
              >
                <span className={`text-[10px] transition ${open === item.href ? "rotate-180" : ""}`}>▼</span>
              </button>
            ) : null}
          </div>
          {item.children && open === item.href ? <MenuPanel lang={lang} items={item.children} /> : null}
        </div>
      ))}
    </nav>
  );
}

function MenuPanel({ lang, items }: { lang: Lang; items: NonNullable<NavItem["children"]> }) {
  return (
    <div className="absolute start-0 top-full z-50 w-80 rounded-2xl border border-[#e0b15a]/40 bg-white p-2 shadow-[0_18px_50px_rgba(16,24,38,0.16)]">
      {items.map((child) => (
        <Link key={child.href} href={child.href} className="block rounded-xl px-3 py-2.5 text-sm font-semibold leading-6 text-[#172033] hover:bg-[#0c4da2] hover:text-white">
          {labelOf(child, lang)}
        </Link>
      ))}
    </div>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<Lang>("fa");
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);
  useEffect(() => {
    const saved = window.localStorage.getItem("shidbar_lang");
    if (saved === "en" || saved === "fa") setLangState(saved);
  }, []);
  function setLang(next: Lang) {
    setLangState(next);
    window.localStorage.setItem("shidbar_lang", next);
  }
  const t = copy[lang];
  return (
    <LangContext.Provider value={{ lang, t, setLang }}>
      <div dir={lang === "fa" ? "rtl" : "ltr"} className="min-h-screen bg-[#f7f4ee] text-[#172033]" style={{ colorScheme: "light" }}>
        <header className="sticky top-0 z-40 shadow-[0_10px_30px_rgba(16,24,38,0.08)]">
          <div className="bg-[#101826] text-white">
            <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-1.5">
              <Link href="/" className="shrink-0">
                <img src="/shidro-logo.png" alt="شیدرو" className="h-16 w-auto object-contain sm:h-[4.5rem]" />
              </Link>
              <div className="ms-auto flex items-center gap-2">
                <a href={`tel:${OFFICE_PHONE}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-semibold text-white/90">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M7 3.5h2.2l1.2 3-1.6 1a12 12 0 0 0 5.5 5.5l1-1.6 3 1.2V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 5 6.7 2 2 0 0 1 7 3.5Z" />
                  </svg>
                  {OFFICE_PHONE}
                </a>
                <button type="button" className={`rounded-full px-2.5 py-1 text-xs font-bold ${lang === "fa" ? "bg-white text-[#141b27]" : "text-white/60"}`} onClick={() => setLang("fa")}>
                  فا
                </button>
                <button type="button" className={`rounded-full px-2.5 py-1 text-xs font-bold ${lang === "en" ? "bg-white text-[#141b27]" : "text-white/60"}`} onClick={() => setLang("en")}>
                  EN
                </button>
                <Link href="/login" className="rounded-full bg-[#e0b15a] px-4 py-2 text-sm font-black text-[#141b27] shadow-[0_8px_18px_rgba(224,177,90,0.35)] hover:bg-[#f0c56e]">
                  {lang === "fa" ? "ورود" : "Sign in"}
                </Link>
                <button type="button" className="rounded-full border border-white/20 px-3 py-1.5 text-sm font-bold lg:hidden" onClick={() => setMobile((value) => !value)}>
                  {t.menu}
                </button>
              </div>
            </div>
          </div>
          <div className="border-b border-[#e6dfd2] bg-[#fbf8f2]/95 backdrop-blur">
          <DesktopNav lang={lang} open={open} setOpen={setOpen} />
          {mobile ? (
            <div className="border-t border-[#e6dfd2] px-3 py-2 lg:hidden">
              {marketingNav().map((item) => (
                <div key={item.href} className="border-b border-[#e6dfd2]/80 last:border-0">
                  <div className="flex items-center justify-between">
                    <Link href={item.href} className={`rounded-full px-3 py-2 text-sm font-bold ${pathname === item.href ? "bg-[#0c4da2] text-white" : "text-[#172033]"}`}>
                      {labelOf(item, lang)}
                    </Link>
                    {item.children ? (
                      <button
                        type="button"
                        className="px-3 py-2 text-xs font-bold text-[#8d6a2f]"
                        aria-expanded={open === item.href}
                        onClick={() => setOpen(open === item.href ? null : item.href)}
                      >
                        {t.submenu}
                      </button>
                    ) : null}
                  </div>
                  {item.children && open === item.href ? (
                    <div className="grid pb-2">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="rounded-xl px-4 py-2 text-sm font-semibold leading-6 text-[#0c4da2] hover:bg-[#e0b15a]/20">
                          {labelOf(child, lang)}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
          </div>
        </header>
        {children}
        <footer className="bg-[#0b1220] text-sm text-[#f7f1e6]">
          <div className="border-b border-white/10 py-6">
            <p className="mb-4 text-center text-sm font-bold text-[#e0b15a]">{lang === "fa" ? "برندهای طرف قرارداد" : "Contract brands"}</p>
            <PartnerSlide />
          </div>
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
            <div>
              <img src="/shidro-logo.png" alt="شیدرو" className="h-16 w-auto object-contain" />
              <p className="mt-4 text-base font-black text-[#e0b15a]">{lang === "fa" ? SLOGAN : "Shidro, toward the destination"}</p>
              <p className="mt-3 leading-7 text-[#f7f1e6]/70">
                {lang === "fa"
                  ? "شیدرو انبار، پخش و هماهنگی تحویل بار را برای برندهای طرف قرارداد انجام می‌دهد و وضعیت هر بار را از ثبت تا رسید مقصد روشن نگه می‌دارد."
                  : "Shidro warehouses, distributes and coordinates delivery for contract brands, and keeps each load clear from registration to proof of arrival."}
              </p>
            </div>
            <div>
              <FooterTitle>{lang === "fa" ? "خدمات" : "Services"}</FooterTitle>
              <div className="mt-4 grid gap-2">
                {services.slice(0, 6).map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} className="text-[#f7f1e6]/75 hover:text-white">
                    {service.title[lang]}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <FooterTitle>{lang === "fa" ? "دسترسی" : "Links"}</FooterTitle>
              <div className="mt-4 grid gap-2">
                <Link href="/" className="text-[#f7f1e6]/75 hover:text-white">{lang === "fa" ? "صفحه اصلی" : "Home"}</Link>
                <Link href="/about" className="text-[#f7f1e6]/75 hover:text-white">{lang === "fa" ? "درباره ما" : "About"}</Link>
                <Link href="/contact" className="text-[#f7f1e6]/75 hover:text-white">{lang === "fa" ? "تماس با ما" : "Contact"}</Link>
                <Link href="/request" className="text-[#f7f1e6]/75 hover:text-white">{lang === "fa" ? "درخواست خدمات" : "Service request"}</Link>
                <Link href="/login" className="text-[#f7f1e6]/75 hover:text-white">{lang === "fa" ? "پورتال طرف قرارداد" : "Contract party portal"}</Link>
              </div>
            </div>
            <div>
              <FooterTitle>{lang === "fa" ? "ارتباط با ما" : "Contact"}</FooterTitle>
              <div className="mt-4 grid gap-2 leading-7 text-[#f7f1e6]/75">
                <p>{lang === "fa" ? `دفتر مرکزی: ${OFFICE_ADDRESS}` : "Head office: Tehran, old Qom road, km 6"}</p>
                <p>{lang === "fa" ? WAREHOUSE_ADDRESS : "Shourabad warehouse"}</p>
                {SUPPORT_PHONES.map((phone) => (
                  <a key={phone} href={`tel:${phone}`} className="hover:text-white">
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 px-4 py-6">
            <EnamadSeal />
            <p className="text-xs text-[#f7f1e6]/55">{lang === "fa" ? "شیدرو، به سمت مقصد" : "Shidro, toward the destination"}</p>
          </div>
        </footer>
      </div>
    </LangContext.Provider>
  );
}

function FooterTitle({ children }: { children: string }) {
  return (
    <p className="border-b border-[#e0b15a]/40 pb-2 text-base font-black text-[#e0b15a]">
      {children}
    </p>
  );
}

function PartnerSlide() {
  return (
    <div className="partner-marquee overflow-hidden" dir="ltr">
      <div className="partner-track">
        {[...CONTRACT_PARTNERS, ...CONTRACT_PARTNERS].map((partner, index) => (
          <div key={`${partner.name}-${index}`} className="grid h-24 w-40 shrink-0 place-items-center rounded-2xl bg-white px-3 shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
            {"logo" in partner && partner.logo ? (
              <img src={partner.logo} alt={partner.name} className="max-h-16 w-auto max-w-full object-contain" />
            ) : (
              <span className="px-2 text-center text-sm font-black text-[#172033]">{partner.name}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const GLYPHS = [
  "M3 20V9l9-5 9 5v11H3Zm5-2h8M8 14h8M8 11h5",
  "M3 15h12l3-5H8L3 15Zm2.5 0v3m8-3v3",
  "M4 16c2.5-7 6-9 8-9s3.5 4 8 4",
  "M4 8h9v8H4V8Zm9 2.5h3.5L20 14v2h-7",
  "M5 19V8l7-4 7 4v11",
  "M4 12h16M12 4v16",
  "M12 3l2.5 6H21l-5 4 2 7-6-4-6 4 2-7-5-4h6.5L12 3Z",
  "M4 18c3-1 4-6 8-6s5 5 8 4",
];

export function HomePage() {
  const { lang } = useShidbarCopy();
  const h = home[lang];
  const floor = services.filter((service) => service.group === "3pl");
  const desk = services.filter((service) => service.group === "4pl");
  return (
    <main>
      <section className="relative overflow-hidden bg-[#141b27] text-[#f7f1e6]">
        <div className="pointer-events-none absolute -start-16 top-8 h-64 w-64 rounded-full bg-[#8d6a2f]/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 end-0 h-40 w-2/3 bg-[linear-gradient(135deg,transparent_0%,rgba(212,180,131,0.08)_100%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
          <div>
            <p className="text-sm font-semibold text-[#d4b483]">{h.kicker}</p>
            <h1 className="mt-4 max-w-xl text-4xl font-black leading-[1.35] md:text-5xl">{h.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-9 text-[#f7f1e6]/75">{h.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request" className="rounded-full bg-[#e0b15a] px-5 py-3 font-black text-[#141b27] shadow-[0_10px_24px_rgba(224,177,90,0.28)] hover:bg-[#f0c56e]">
                {h.request}
              </Link>
              <Link href="/login" className="rounded-full border border-[#e0b15a] bg-[#0c4da2] px-5 py-3 font-black text-white hover:bg-[#1560c4]">
                {h.portal}
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-x-10 top-4 h-40 rounded-full bg-[#0c4da2]/50 blur-3xl" />
            <img src="/shidro-logo.png" alt="" className="relative mx-auto h-52 w-auto object-contain" />
            <svg viewBox="0 0 420 88" className="relative w-full" aria-hidden>
              <path d="M18 60C92 60 108 16 184 16s92 58 218 16" fill="none" stroke="#e0b15a" strokeWidth="3" strokeDasharray="8 8" />
              <circle cx="18" cy="60" r="7" fill="#3b82f6" />
              <circle cx="184" cy="16" r="7" fill="#e0b15a" />
              <circle cx="402" cy="32" r="7" fill="#f7f1e6" />
            </svg>
            <div className="relative mt-3 grid gap-3">
              {h.notes.map(([title, body], index) => (
                <article key={title} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e0b15a] text-sm font-black text-[#141b27]">0{index + 1}</span>
                  <span>
                    <h2 className="text-lg font-black">{title}</h2>
                    <p className="mt-1 leading-7 text-[#f7f1e6]/75">{body}</p>
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-[#e6dfd2] bg-[#f4f0e8]">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-black">{h.stepsTitle}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {h.steps.map(([title, body], index) => (
              <li key={title} className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-[0_10px_30px_rgba(23,32,51,0.04)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#101826] text-[#e0b15a]">
                  <Glyph d={GLYPHS[index] ?? GLYPHS[0]} />
                </span>
                <h3 className="mt-4 text-xl font-black">{title}</h3>
                <p className="mt-2 leading-8 text-[#172033]/75">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16">
        <div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-black">{h.floor}</h2>
            <Link href="/3pl" className="text-sm font-bold text-[#8d6a2f]">
              {h.all}
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {floor.map((service, index) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="flex items-start gap-4 rounded-2xl border border-[#e6dfd2] bg-white p-5 hover:border-[#0c4da2]">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#0c4da2] text-white">
                  <Glyph d={GLYPHS[index] ?? GLYPHS[0]} />
                </span>
                <span>
                  <h3 className="text-lg font-black">{service.title[lang]}</h3>
                  <p className="mt-2 leading-7 text-[#172033]/70">{service.summary[lang]}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-black">{h.desk}</h2>
            <Link href="/4pl" className="text-sm font-bold text-[#8d6a2f]">
              {h.all}
            </Link>
          </div>
          <div className="mt-5 divide-y divide-[#e6dfd2] border-y border-[#e6dfd2]">
            {desk.map((service, index) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="flex items-center gap-4 py-4 hover:bg-white">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#101826] text-[#e0b15a]">
                  <Glyph d={GLYPHS[(index + 4) % GLYPHS.length]} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{service.title[lang]}</span>
                  <span className="mt-1 block text-sm leading-6 text-[#172033]/60">{service.summary[lang]}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-[#e6dfd2] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <p className="text-sm font-bold text-[#8d6a2f]">{lang === "fa" ? SLOGAN : "Shidro, toward the destination"}</p>
          <h2 className="mt-2 text-2xl font-black">{lang === "fa" ? "طرف‌های قرارداد شیدرو" : "Shidro contract partners"}</h2>
          <p className="mt-3 max-w-3xl leading-8 text-[#172033]/70">
            {lang === "fa"
              ? "برای هر بار این اطلاعات در پنل ثبت و پیگیری می‌شود: نام شرکت، فروشگاه، شعبه، مقصد، شماره فاکتور، مبلغ، تعداد کارتن، انبار، تاریخ تحویل، راننده و رسید."
              : "Each load keeps the company, store, branch, destination, invoice, amount, cartons, warehouse, delivery date, driver and receipt."}
          </p>
          <div className="mt-8">
            <PartnerSlide />
          </div>
        </div>
      </section>
      <section className="bg-[#101826] text-[#f7f1e6]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-10">
          <div>
            <h2 className="text-2xl font-black">{lang === "fa" ? "برای هماهنگی حمل و انبار تماس بگیرید" : "Call to coordinate freight and warehousing"}</h2>
            <p className="mt-2 leading-8 text-[#f7f1e6]/75">{lang === "fa" ? `دفتر: ${OFFICE_PHONE}` : `Office: ${OFFICE_PHONE}`}</p>
          </div>
          <Link href="/contact" className="rounded-full bg-[#e0b15a] px-5 py-3 font-black text-[#141b27]">
            {lang === "fa" ? "تماس با ما" : "Contact us"}
          </Link>
        </div>
      </section>
    </main>
  );
}

export function ServiceGroup({ group }: { group: "3pl" | "4pl" }) {
  const { lang } = useShidbarCopy();
  const meta = groups[group];
  const rows = services.filter((service) => service.group === group);
  return (
    <main className="mx-auto max-w-4xl px-4 py-14">
      <p className="text-sm font-bold text-[#8d6a2f]">{group === "3pl" ? "3PL" : "4PL"}</p>
      <h1 className="mt-2 text-4xl font-black">{meta.title[lang]}</h1>
      <p className="mt-5 text-lg leading-9 text-[#172033]/75">{meta.intro[lang]}</p>
      <div className="mt-8 grid gap-3">
        {rows.map((service) => (
          <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-2xl border border-[#e6dfd2] bg-white p-5 hover:border-[#8d6a2f]">
            <h2 className="text-xl font-black">{service.title[lang]}</h2>
            <p className="mt-2 leading-8 text-[#172033]/70">{service.summary[lang]}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

export function TextPage({ title, paragraphs, action }: { title: string; paragraphs: string[]; action?: { href: string; label: string } }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-4xl font-black text-[#172033]">{title}</h1>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-5 text-lg leading-9 text-slate-700">
          {paragraph}
        </p>
      ))}
      {action ? (
        <Link href={action.href} className="mt-8 inline-flex rounded-full bg-[#172033] px-5 py-3 font-bold text-[#f7f1e6]">
          {action.label}
        </Link>
      ) : null}
    </main>
  );
}

export function PostList({ kind }: { kind: "blog" | "news" }) {
  const { t } = useShidbarCopy();
  const rows = posts.filter((post) => post.kind === kind);
  return (
    <main className="mx-auto grid max-w-4xl gap-4 px-4 py-14">
      <h1 className="text-4xl font-black text-[#172033]">{kind === "blog" ? t.blog : t.news}</h1>
      {rows.map((post) => (
        <Link key={post.slug} href={`/${kind}/${post.slug}`} className="rounded-2xl border border-[#e6dfd2] bg-white p-5 hover:border-[#8d6a2f]">
          <h2 className="text-xl font-bold">{post.title}</h2>
          <p className="mt-2 leading-8 text-slate-600">{post.body.slice(0, 140)}…</p>
        </Link>
      ))}
    </main>
  );
}

export function PostPage({ kind, slug }: { kind: "blog" | "news"; slug: string }) {
  const post = findPost(kind, slug);
  if (!post) return <main className="px-4 py-14 text-center">این مطلب پیدا نشد.</main>;
  return <TextPage title={post.title} paragraphs={[post.body]} />;
}
