import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شیدبار",
  description: "لجستیک، انبارداری و پخش شیدبار",
};

export default function ShidbarRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
