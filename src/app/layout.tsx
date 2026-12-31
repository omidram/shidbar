import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import packageJson from "../../package.json";
import "./globals.css";

const vazir = localFont({
  src: "../fonts/Vazirmatn-Variable.woff2",
  variable: "--font-vazir",
  display: "swap",
  weight: "100 900",
  adjustFontFallback: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "شیدرو",
  description: "فروش، توزیع و حمل کالای شیدرو برای فروشگاه‌های زنجیره‌ای و دیگر کانال‌های توزیع",
  icons: { icon: "/shidro-logo.png", apple: "/shidro-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${vazir.className}`}>
      <body className={vazir.className}>
        <Providers>{children}</Providers>
        <p className="bg-[#101826] py-2 text-center text-xs font-bold text-[#e0b15a]">نسخه {packageJson.version}</p>
      </body>
    </html>
  );
}
