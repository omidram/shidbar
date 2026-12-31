"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { groups, marketingNav, services, type NavItem } from "@/components/shidbar/catalog";
import { EnamadSeal } from "@/components/shidbar/enamad";
import { COMPANY_ABOUT, COMPANY_CHANNELS, COMPANY_OFFERS } from "@/components/shidbar/company-copy";
import { BRAND_NAME, CONTRACT_PARTNERS, LEGAL_NAME, OFFICE_ADDRESS, OFFICE_PHONE, SLOGAN, SUPPORT_PHONES, WAREHOUSE_ADDRESS } from "@/lib/support-phones";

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
    <nav className="mx-auto hidden w-full items-center justify-center gap-0.5 px-2 py-1 lg:flex">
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
              className={`whitespace-nowrap rounded-full px-2 py-1.5 text-[12px] font-bold leading-5 transition ${pathname === item.href ? "text-[#f0b429]" : "text-white/85 hover:text-[#f0b429]"}`}
            >
              {labelOf(item, lang)}
            </Link>
            {item.children ? (
              <button
                type="button"
                className="grid h-7 w-7 place-items-center rounded-full text-white/70 hover:text-[#f0b429]"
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
      <div dir={lang === "fa" ? "rtl" : "ltr"} className="min-h-screen bg-[#faf7f2] text-[#172033]" style={{ colorScheme: "light" }}>
        <header className="sticky top-0 z-40 bg-[#0b1220]/95 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2">
            <Link href="/" className="shrink-0">
              <img src="/shidro-logo.png" alt="شیدرو" className="h-14 w-auto object-contain sm:h-16" />
            </Link>
            <div className="hidden min-w-0 flex-1 lg:block">
              <DesktopNav lang={lang} open={open} setOpen={setOpen} />
            </div>
            <div className="ms-auto flex shrink-0 items-center gap-2">
              <a href={`tel:${OFFICE_PHONE}`} className="hidden items-center gap-2 text-sm font-semibold text-white/85 xl:inline-flex">
                {OFFICE_PHONE}
              </a>
              <button type="button" className={`rounded-full px-2.5 py-1 text-xs font-bold ${lang === "fa" ? "bg-white text-[#141b27]" : "text-white/60"}`} onClick={() => setLang("fa")}>
                فا
              </button>
              <button type="button" className={`rounded-full px-2.5 py-1 text-xs font-bold ${lang === "en" ? "bg-white text-[#141b27]" : "text-white/60"}`} onClick={() => setLang("en")}>
                EN
              </button>
              <Link href="/login" className="whitespace-nowrap rounded-full bg-[#f0b429] px-4 py-2 text-sm font-black text-[#141b27] shadow-[0_8px_18px_rgba(240,180,41,0.35)] hover:bg-[#ffc44d]">
                {lang === "fa" ? "پورتال طرف قرارداد" : "Partner portal"}
              </Link>
              <button type="button" className="rounded-full border border-white/20 px-3 py-1.5 text-sm font-bold lg:hidden" onClick={() => setMobile((value) => !value)}>
                {t.menu}
              </button>
            </div>
          </div>
          {mobile ? (
            <div className="border-t border-white/10 px-3 py-2 lg:hidden">
              {marketingNav().map((item) => (
                <div key={item.href} className="border-b border-white/10 last:border-0">
                  <div className="flex items-center justify-between">
                    <Link href={item.href} className={`rounded-full px-3 py-2 text-sm font-bold ${pathname === item.href ? "text-[#f0b429]" : "text-white"}`}>
                      {labelOf(item, lang)}
                    </Link>
                    {item.children ? (
                      <button
                        type="button"
                        className="px-3 py-2 text-xs font-bold text-[#f0b429]"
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
                        <Link key={child.href} href={child.href} className="rounded-xl px-4 py-2 text-sm font-semibold leading-6 text-white/80 hover:bg-white/10">
                          {labelOf(child, lang)}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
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
                  ? `${LEGAL_NAME} با نام تجاری ${BRAND_NAME} فروش، توزیع و حمل کالا را در فروشگاه‌های زنجیره‌ای و دیگر کانال‌های توزیع مدیریت می‌کند.`
                  : `${LEGAL_NAME}, trading as Shidro, manages sales, distribution and freight for chain stores and other distribution channels.`}
              </p>
            </div>
            <div>
              <FooterTitle>{lang === "fa" ? "خدمات" : "Services"}</FooterTitle>
              <div className="mt-4 grid gap-2">
                {["contracts", "merchandise", "order-dispatch", "chain-stores", "warehousing", "retail"].map((slug) => {
                  const service = services.find((item) => item.slug === slug);
                  if (!service) return null;
                  return (
                    <Link key={service.slug} href={`/services/${service.slug}`} className="text-[#f7f1e6]/75 hover:text-white">
                      {service.title[lang]}
                    </Link>
                  );
                })}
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

function SectionKicker({ children }: { children: string }) {
  return (
    <p className="flex items-center justify-center gap-3 text-sm font-bold text-[#1f7a8c]">
      <span className="h-px w-8 bg-[#1f7a8c]" />
      {children}
      <span className="h-px w-8 bg-[#1f7a8c]" />
    </p>
  );
}

function HeroTruck({ lang }: { lang: Lang }) {
  return (
    <div className="hero-truck-scene">
      <div className="hero-truck-road" aria-hidden />
      <div className="hero-truck-rig">
        <Image
          src="/shidro-truck.png"
          alt={lang === "fa" ? "کامیون شیدرو" : "Shidro truck"}
          width={800}
          height={533}
          className="hero-truck-photo"
          preload
          unoptimized
        />
        <span className="hero-wheel hero-wheel-rear-a" aria-hidden>
          <Image src="/hero-wheel-rear-a.png" alt="" width={52} height={56} unoptimized />
          <span className="hero-wheel-hub" />
        </span>
        <span className="hero-wheel hero-wheel-rear-b" aria-hidden>
          <Image src="/hero-wheel-rear-b.png" alt="" width={52} height={56} unoptimized />
          <span className="hero-wheel-hub" />
        </span>
        <span className="hero-wheel hero-wheel-front" aria-hidden>
          <Image src="/hero-wheel-front.png" alt="" width={60} height={68} unoptimized />
          <span className="hero-wheel-hub" />
        </span>
        <span className="hero-lamp hero-lamp-a" aria-hidden />
        <span className="hero-lamp hero-lamp-b" aria-hidden />
        <span className="hero-beam hero-beam-a" aria-hidden />
        <span className="hero-beam hero-beam-b" aria-hidden />
        <span className="hero-lamp-glow" aria-hidden />
      </div>
    </div>
  );
}

export function HomePage() {
  const { lang } = useShidbarCopy();
  const featured = ["contracts", "merchandise", "order-dispatch", "chain-stores", "warehousing", "retail"]
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));
  const stats = [
    { value: "۵", label: lang === "fa" ? "انبار فعال" : "Active warehouses" },
    { value: String(CONTRACT_PARTNERS.length), label: lang === "fa" ? "برند طرف قرارداد" : "Contract brands" },
    { value: "۳", label: lang === "fa" ? "وضعیت پیگیری بار" : "Load tracking stages" },
  ];
  return (
    <main>
      <section className="shidro-hero relative overflow-hidden text-white">
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          <div>
            <p className="text-4xl font-black leading-[1.35] md:text-5xl">{lang === "fa" ? "شیدرو، به سمت مقصد" : "Shidro, toward the destination"}</p>
            <h1 className="mt-5 text-2xl font-black text-[#f0b429] md:text-3xl">{lang === "fa" ? LEGAL_NAME : "Shidvar Tejarat Iranian"}</h1>
            <p className="mt-4 max-w-xl text-lg leading-9 text-white/80">
              {lang === "fa" ? "فروش، توزیع و حمل کالا با نام تجاری شیدرو" : "Sales, distribution and freight, trading as Shidro"}
            </p>
            <p className="mt-2 max-w-xl leading-8 text-white/70">
              {lang === "fa"
                ? "پیگیری قرارداد، امور کالایی و سفارش‌گیری تا ارسال به فروشگاه‌های زنجیره‌ای"
                : "Contract follow-up, merchandise work, order taking and dispatch to chain stores"}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className="rounded-full bg-[#f0b429] px-6 py-3 font-black text-[#141b27] shadow-[0_10px_24px_rgba(240,180,41,0.35)] hover:bg-[#ffc44d]">
                {lang === "fa" ? "پورتال طرف قرارداد" : "Partner portal"}
              </Link>
              <Link href="/request" className="rounded-full border border-white/40 px-6 py-3 font-black text-white hover:bg-white/10">
                {lang === "fa" ? "درخواست همکاری" : "Request cooperation"}
              </Link>
            </div>
          </div>
          <HeroTruck lang={lang} />
        </div>
      </section>

      <section className="bg-[#faf7f2]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionKicker>{lang === "fa" ? "در یک نگاه" : "At a glance"}</SectionKicker>
            <h2 className="mt-4 text-center text-3xl font-black md:text-start">{lang === "fa" ? "درباره شیدرو بیشتر بدانید" : "Learn more about Shidro"}</h2>
            <p className="mt-5 leading-9 text-[#172033]/75">{COMPANY_ABOUT[lang][0]}</p>
            <p className="mt-4 leading-9 text-[#172033]/75">{COMPANY_ABOUT[lang][1]}</p>
            <div className="mt-8 grid gap-3 rounded-[28px] bg-[#0b1220] p-6 text-white sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="text-center">
                  <p className="text-3xl font-black text-[#f0b429]">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-white/75">{item.label}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="mt-6 inline-flex rounded-full bg-[#f0b429] px-5 py-2.5 text-sm font-black text-[#141b27]">
              {lang === "fa" ? "اطلاعات بیشتر" : "More information"}
            </Link>
          </div>
          <div className="overflow-hidden rounded-[28px] bg-[#0b1220] p-8 text-white shadow-[0_20px_50px_rgba(11,18,32,0.18)]">
            <img src="/shidro-logo.png" alt="شیدرو" className="mx-auto h-28 w-auto object-contain" />
            <p className="mt-6 text-center text-xl font-black text-[#f0b429]">{lang === "fa" ? SLOGAN : "Shidro, toward the destination"}</p>
            <p className="mt-4 text-center leading-8 text-white/75">{lang === "fa" ? OFFICE_ADDRESS : "Tehran, old Qom road, km 6"}</p>
            <p className="mt-2 text-center text-white/75">{lang === "fa" ? WAREHOUSE_ADDRESS : "Shoorabad warehouse"}</p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionKicker>{lang === "fa" ? "آنچه ارائه می‌دهیم" : "What we provide"}</SectionKicker>
          <h2 className="mt-4 text-center text-3xl font-black">{lang === "fa" ? "خدمات شیدرو" : "Shidro services"}</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center leading-8 text-[#172033]/70">
            {lang === "fa"
              ? "پیگیری قرارداد، امور کالایی، سفارش‌گیری و ارسال، کنار انبار و توزیع فروشگاه‌های زنجیره‌ای."
              : "Contract follow-up, merchandise work, order taking and dispatch, beside warehousing and chain-store distribution."}
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((service, index) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-[24px] bg-[#faf7f2] p-5 text-center shadow-[0_10px_24px_rgba(23,32,51,0.04)] hover:-translate-y-0.5">
                <p className="text-sm font-black text-[#172033]/35">0{index + 1}</p>
                <span className="mx-auto mt-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#e7f4f6] text-[#1f7a8c]">
                  <Glyph d={GLYPHS[index] ?? GLYPHS[0]} />
                </span>
                <h3 className="mt-4 text-base font-black leading-7">{service.title[lang]}</h3>
                <p className="mt-2 text-sm leading-7 text-[#172033]/65">{service.summary[lang]}</p>
                <span className="mt-4 inline-block text-sm font-bold text-[#1f7a8c]">{lang === "fa" ? "اطلاعات بیشتر" : "More"}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#faf7f2]">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionKicker>{lang === "fa" ? "حوزه‌های کار" : "Work areas"}</SectionKicker>
          <h2 className="mt-4 text-center text-3xl font-black">{lang === "fa" ? "از قرارداد تا شلف و ارسال" : "From the contract to the shelf and dispatch"}</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {COMPANY_OFFERS.map((offer) => (
              <article key={offer.slug} className="rounded-[24px] bg-white p-6 shadow-[0_10px_24px_rgba(23,32,51,0.04)]">
                <h3 className="text-xl font-black">{offer.title[lang]}</h3>
                <ul className="mt-4 grid gap-2 text-sm leading-7 text-[#172033]/75">
                  {offer.items.map((item) => (
                    <li key={item.fa} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f0b429]" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${offer.slug}`} className="mt-5 inline-block text-sm font-bold text-[#1f7a8c]">
                  {lang === "fa" ? "اطلاعات بیشتر" : "More"}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(120deg,#0b1220_0%,#123152_55%,#0b1220_100%)] text-white">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-sm font-bold text-[#f0b429]">{lang === "fa" ? "با ما همراه شوید" : "Work with us"}</p>
          <h2 className="mt-3 text-3xl font-black">{lang === "fa" ? "برای همکاری با ما آماده اید؟" : "Ready to work with us?"}</h2>
          <p className="mt-4 leading-8 text-white/75">
            {lang === "fa"
              ? "برای پیگیری قرارداد، امور کالایی، سفارش‌گیری یا ارسال به فروشگاه‌های زنجیره‌ای، نوع کالا، حجم تقریبی و مقصد را بنویسید."
              : "For contract follow-up, merchandise work, order taking or dispatch to chain stores, send the cargo type, approximate volume and destination."}
          </p>
          <Link href="/contact" className="mt-8 inline-flex rounded-full bg-[#f0b429] px-8 py-3 font-black text-[#141b27] shadow-[0_10px_24px_rgba(240,180,41,0.35)]">
            {lang === "fa" ? "تماس با ما" : "Contact us"}
          </Link>
        </div>
      </section>

      <section className="bg-[#faf7f2]">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionKicker>{lang === "fa" ? "با ما همراه شوید" : "Our partners"}</SectionKicker>
          <h2 className="mt-4 text-center text-3xl font-black">{lang === "fa" ? "مفتخریم به همکاری با برندهای طرف قرارداد" : "Proud to work with our contract brands"}</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center leading-8 text-[#172033]/70">
            {lang === "fa"
              ? "اعتماد برندهای طرف قرارداد با ثبت دقیق بار، نظم انبار و پیگیری تا رسید مقصد ساخته می‌شود."
              : "Contract-brand trust is built by accurate registration, warehouse order and follow-up through proof of arrival."}
          </p>
          <div className="mt-8">
            <PartnerSlide />
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(120deg,#0d3b4c_0%,#0b1220_60%)] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-black">{lang === "fa" ? "چرا شیدرو؟" : "Why Shidro?"}</h2>
            <p className="mt-4 text-lg text-[#f0b429]">{lang === "fa" ? "خدمات منظم، قابل پیگیری و دقیق" : "Regular, trackable and accurate service"}</p>
          </div>
          <div className="leading-9 text-white/80">
            <p>{COMPANY_ABOUT[lang][2]}</p>
            <p className="mt-4">{COMPANY_ABOUT[lang][3]}</p>
            <p className="mt-4 font-bold text-[#f0b429]">{lang === "fa" ? "وقتی زمان تحویل مهم است، وضعیت بار باید دیده شود." : "When delivery timing matters, the load status has to stay visible."}</p>
          </div>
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
      <p className="text-sm font-bold text-[#1f7a8c]">{group === "3pl" ? "3PL" : "4PL"}</p>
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

export function TextPage({
  title,
  paragraphs,
  points,
  action,
}: {
  title: string;
  paragraphs: string[];
  points?: string[];
  action?: { href: string; label: string };
}) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-4xl font-black text-[#172033]">{title}</h1>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-5 text-lg leading-9 text-slate-700">
          {paragraph}
        </p>
      ))}
      {points?.length ? (
        <ul className="mt-6 grid gap-3">
          {points.map((point) => (
            <li key={point} className="rounded-2xl border border-[#e6dfd2] bg-white px-4 py-3 leading-8 text-slate-700">
              {point}
            </li>
          ))}
        </ul>
      ) : null}
      {action ? (
        <Link href={action.href} className="mt-8 inline-flex rounded-full bg-[#f0b429] px-5 py-3 font-bold text-[#141b27]">
          {action.label}
        </Link>
      ) : null}
    </main>
  );
}

export function AboutPage() {
  const { lang } = useShidbarCopy();
  return (
    <main className="mx-auto max-w-4xl px-4 py-14">
      <p className="text-sm font-bold text-[#1f7a8c]">{lang === "fa" ? SLOGAN : "Shidro, toward the destination"}</p>
      <h1 className="mt-2 text-4xl font-black text-[#172033]">{lang === "fa" ? "درباره شیدرو" : "About Shidro"}</h1>
      {COMPANY_ABOUT[lang].map((paragraph) => (
        <p key={paragraph} className="mt-5 text-lg leading-9 text-slate-700">
          {paragraph}
        </p>
      ))}
      <h2 className="mt-10 text-2xl font-black">{lang === "fa" ? "کانال‌های توزیع" : "Distribution channels"}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {COMPANY_CHANNELS.map((channel) => (
          <span key={channel.fa} className="rounded-full bg-[#faf7f2] px-4 py-2 text-sm font-bold text-[#172033]">
            {channel[lang]}
          </span>
        ))}
      </div>
      <div className="mt-10 grid gap-4">
        {COMPANY_OFFERS.map((offer) => (
          <section key={offer.slug} className="rounded-[24px] border border-[#e6dfd2] bg-white p-6">
            <h2 className="text-2xl font-black">{offer.title[lang]}</h2>
            <ul className="mt-4 grid gap-2 leading-8 text-slate-700">
              {offer.items.map((item) => (
                <li key={item.fa}>{item[lang]}</li>
              ))}
            </ul>
            <Link href={`/services/${offer.slug}`} className="mt-4 inline-block text-sm font-bold text-[#1f7a8c]">
              {lang === "fa" ? "صفحه این خدمت" : "Service page"}
            </Link>
          </section>
        ))}
      </div>
      <p className="mt-8 leading-8 text-slate-700">
        {lang === "fa" ? `دفتر: ${SUPPORT_PHONES.join("، ")}` : `Office: ${SUPPORT_PHONES.join(", ")}`}
      </p>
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
