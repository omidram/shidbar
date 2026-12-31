import type { LocaleText } from "@/components/shidbar/catalog";

export const COMPANY_CHANNELS: LocaleText[] = [
  { fa: "فروشگاه زنجیره‌ای", en: "Chain stores" },
  { fa: "نمایندگان", en: "Agents" },
  { fa: "فروشگاه‌های آنلاین", en: "Online stores" },
  { fa: "ارگان‌ها و سازمان‌ها", en: "Organizations" },
  { fa: "هتل‌ها", en: "Hotels" },
  { fa: "رستوران‌ها", en: "Restaurants" },
  { fa: "سوپرمارکت‌ها", en: "Supermarkets" },
  { fa: "گالری‌ها", en: "Galleries" },
];

export const COMPANY_ABOUT: { fa: string[]; en: string[] } = {
  fa: [
    "شرکت بازرگانی شیدور تجارت ایرانیان با نام تجاری شیدرو یک شرکت اجرایی و مشاوره در زمینه فروش، توزیع و حمل‌ونقل کالا در کانال‌های توزیع است: فروشگاه زنجیره‌ای، نمایندگان، فروشگاه‌های آنلاین، ارگان‌ها و سازمان‌ها، هتل‌ها، رستوران‌ها، سوپرمارکت‌ها و گالری‌ها. خدمات لجستیکی و اجرایی این شرکت به دو بخش خدمات انبارداری و خدمات توزیع کالا تقسیم می‌شود.",
    "ما با هدف ارائه خدمات تخصصی در حوزه‌های فروش، حمل‌ونقل و توزیع کالا، با در اختیار داشتن نیروهای متخصص فروش و امکانات بازاریابی و همچنین با بهره‌گیری از شبکه گسترده حمل‌ونقل، تیم اجرایی متخصص و زیرساخت‌های عملیاتی، خدمات فروش، ارسال و توزیع کالا را برای تولیدکنندگان، برندها و فروشگاه‌های زنجیره‌ای در سراسر کشور مدیریت می‌کنیم.",
    "تمرکز شیدرو بر ارائه خدمات منظم، قابل پیگیری و دقیق است تا مشتریان بتوانند توزیع کالا را با اطمینان و آرامش بیشتری انجام دهند.",
    "با توجه به تخصصی بودن و پیچیدگی‌های موجود در فروش و حمل‌ونقل محصولات در لاین‌های مختلف، و رقابت شدید بازاری که با سرعت در حال پیشرفت است، شرکت‌های تولیدی و برندها تمایل دارند دپارتمان فروش و سیستم حمل‌ونقل و توزیع خود را برون‌سپاری کنند تا با خیالی آسوده بیشترین سهم را از این حوزه داشته باشند.",
  ],
  en: [
    "Shidvar Tejarat Iranian, trading as Shidro, is an operating and consulting company for sales, distribution and freight across chain stores, agents, online stores, organizations, hotels, restaurants, supermarkets and galleries. Its logistics work is split into warehousing and goods distribution.",
    "We manage sales, dispatch and distribution for manufacturers, brands and chain stores nationwide, with a specialist sales team, marketing capacity, a wide transport network and an operating floor.",
    "Shidro stays with regular, trackable and accurate service so customers can distribute goods with more confidence.",
    "Sales and freight across product lines are specialized and crowded. Manufacturers and brands often outsource the sales desk and the transport system so they can keep their share of that channel.",
  ],
};

export type OfferBlock = {
  slug: string;
  title: LocaleText;
  summary: LocaleText;
  items: LocaleText[];
};

export const COMPANY_OFFERS: OfferBlock[] = [
  {
    slug: "contracts",
    title: { fa: "پیگیری امور قراردادها", en: "Contract follow-up" },
    summary: {
      fa: "پرونده، تمدید، مصوبات کالایی، نرخ، وصول مطالبات و امور مالی.",
      en: "Files, renewals, product approvals, rates, collections and finance.",
    },
    items: [
      { fa: "تشکیل پرونده و عقد قرارداد", en: "Opening the file and signing the contract" },
      { fa: "تمدید و به‌روزرسانی قراردادها", en: "Renewing and updating contracts" },
      { fa: "پیگیری مصوبات کالایی", en: "Following up product approvals" },
      { fa: "تغییر نرخ و اضافه کردن کالا", en: "Rate changes and adding products" },
      {
        fa: "پیگیری وصول مطالبات تولیدکنندگان محترم طبق قراردادهای فی‌مابین با فروشگاه‌های زنجیره‌ای",
        en: "Following manufacturer receivables under the contracts with chain stores",
      },
      { fa: "پیگیری امور مالی", en: "Following financial affairs" },
    ],
  },
  {
    slug: "merchandise",
    title: { fa: "امور کالایی", en: "Merchandise affairs" },
    summary: {
      fa: "تحلیل فروش، بازرسی دوره‌ای، شلف، نماینده اختصاصی و اجرای پروموشن.",
      en: "Sales analysis, periodic inspection, shelf space, a dedicated representative and promotions.",
    },
    items: [
      { fa: "آنالیز شرایط و پیشنهاد راهکارهای افزایش فروش", en: "Analyzing conditions and proposing ways to raise sales" },
      { fa: "مدیریت فروش و بازرسی‌های منظم و دوره‌ای", en: "Sales management and regular periodic inspections" },
      { fa: "فضای شلف و چیدمان مناسب محصولات", en: "Shelf space and proper product placement" },
      { fa: "نماینده فروش اختصاصی در سراسر فروشگاه‌های زنجیره‌ای", en: "A dedicated sales representative across chain stores" },
      {
        fa: "چیدمان محصولات و اجرای طرح‌های پروموشن و ایونت‌های مختلف توسط نیروهای متخصص چیدمان در سراسر فروشگاه‌های زنجیره‌ای",
        en: "Product placement, promotions and events by specialist merchandisers across chain stores",
      },
    ],
  },
  {
    slug: "order-dispatch",
    title: { fa: "سفارش‌گیری و ارسال کالا", en: "Order taking and dispatch" },
    summary: {
      fa: "فروش سراسری، ارسال کمتر از ۲ روز کاری به تهران و کمتر از ۵ روز به استان‌ها، رسید فاکتور و رفع مغایرت.",
      en: "Nationwide selling, under 2 working days to Tehran and under 5 to other provinces, invoice receipts and discrepancy follow-up.",
    },
    items: [
      {
        fa: "بازاریابی، معرفی و سفارش‌گیری محصولات تولیدی قابل عرضه در لاین‌های مختلف توسط تیم‌های فروش تخصصی سراسر ایران",
        en: "Marketing, introducing and taking orders for products across lines, by specialist sales teams throughout Iran",
      },
      {
        fa: "ارسال کالا کمتر از ۲ روز کاری از زمان اخذ درخواست توسط شبکه لجستیک به کلیه شعب تهران و کمتر از ۵ روز کاری به سایر استان‌ها، شامل فروشگاه‌های اصلی و فرعی سراسر ایران، مطابق با استانداردهای توزیع فروشگاه‌های زنجیره‌ای",
        en: "Dispatch in under 2 working days to every Tehran branch and under 5 working days to other provinces, covering main and secondary stores nationwide, to chain-store distribution standards",
      },
      { fa: "دریافت رسید فاکتورها از فروشگاه‌های زنجیره‌ای", en: "Collecting invoice receipts from chain stores" },
      {
        fa: "ارتباط مداوم با شرکت جهت رفع مغایرت‌های احتمالی در فروشگاه‌ها",
        en: "Staying in contact with the company to clear possible store discrepancies",
      },
    ],
  },
];
