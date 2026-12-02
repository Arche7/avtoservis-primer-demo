import type { Metadata, Viewport } from "next";
import { MotionConfig } from "motion/react";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { JsonLdAutoRepair } from "@/components/JsonLdAutoRepair";
import { MobileActionDock } from "@/components/MobileActionDock";
import { Navbar } from "@/components/Navbar";
import { ScrollMotionController } from "@/components/ScrollMotionController";
import { SITE_INFO } from "@/data/autoservice";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101215",
};

export const metadata: Metadata = {
  title: `${SITE_INFO.brandName} — автосервис в Люберцах с записью по времени (Демо)`,
  description:
    "Демо-сайт автосервиса в Люберцах: онлайн-запись на свободное время по постам, открытые цены от 900 ₽, калькулятор стоимости и связь без лишних звонков.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
        />
        <JsonLdAutoRepair />
      </head>
      <body className="min-h-dvh antialiased selection:bg-[#D42A20] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#D42A20] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Перейти к основному содержанию
        </a>
        <MotionConfig reducedMotion="user">
          <ScrollMotionController />
          <Navbar />
          <main id="main-content" className="min-h-[60dvh]">
            {children}
          </main>
          <Footer />
          <MobileActionDock />
          <CookieBanner />
        </MotionConfig>
      </body>
    </html>
  );
}
