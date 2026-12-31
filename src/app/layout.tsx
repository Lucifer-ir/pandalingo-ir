import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "پاندا لینگو | زبان جدید یاد بگیر، دنیای جدید کشف کن",
  description:
    "با بهترین مدرس‌ها، کلاس‌های تعاملی و دوره‌های جذاب، یادگیری زبان را به یک ماجراجویی شیرین تبدیل کن.",
  metadataBase: new URL("https://lucifer-ir.github.io/pandalingo-ir/"),
  openGraph: {
    title: "پاندا لینگو | یادگیری زبان با ماجراجویی",
    description: "مسیر تازه‌ای برای یادگیری زبان‌های جدید.",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
