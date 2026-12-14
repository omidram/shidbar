import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شیدرو",
  description: "لجستیک، انبارداری و پخش شیدرو",
};

export default function ShidbarRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
