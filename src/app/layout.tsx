import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PriceSmart - نظام تسعير ذكي للمنتججات",
  description: "منصة B2B احترافية تساعد التجار في مقارنة المنتجات وتحليل التكاليف باستخدام نظام خبير لاتخاذ أفضل قرار شراء وتسعير",
  keywords: ["B2B", "تسعير", "نظام خبير", "مقارنة منتجات", "تجارة"],
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
