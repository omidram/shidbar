"use client";

import { TextPage } from "@/components/shidbar/site";
import { OFFICE_PHONE, SLOGAN, SUPPORT_PHONES } from "@/lib/support-phones";

export default function Page() {
  return (
    <TextPage
      title="درباره شیدرو"
      paragraphs={[
        `${SLOGAN}. شیدرو بخش لجستیک و انبارش همین مجموعه است. سایت عمومی، معرفی خدمات و تماس اینجاست. پنل راننده و صاحب بار ایزی بار جدا مانده و طرف قرارداد از آن پنل برداشته شده است.`,
        "شرکت پخش یا تأمین‌کننده در شیدرو بار ثبت می‌کند. مدیر انبار، راننده و رسید مقصد را در پنل مدیریت دنبال می‌کند. ردیابی بازار بار راننده‌ها همچنان در ایزی بار است.",
        `دفتر: ${OFFICE_PHONE} · ${SUPPORT_PHONES.join("، ")}`,
      ]}
    />
  );
}
