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
  description: "لجستیک، انبارداری و پخش شیدرو",
  icons: { icon: "/shidro-logo.png", apple: "/shidro-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${vazir.className}`}>
      <body className={vazir.className}>
        <Providers>{children}</Providers>
        <p className="pointer-events-none fixed inset-x-0 bottom-1 z-20 text-center text-[11px] font-semibold text-muted">نسخه {packageJson.version}</p>
      </body>
    </html>
  );
}
