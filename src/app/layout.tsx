import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Providers } from "@/components/providers";

const inter = Inter({ variable: "--font-geist-sans", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Искусственный интеллект в работе юридического департамента — 3-дневный тренинг",
  description: "Научитесь пользоваться ИИ без привязки к решению. Промпты для создания, сравнения и проверки документов. Ускорение работы с документами, пакетами и расчётами. Очно 250 000 ₽, онлайн 200 000 ₽.",
  keywords: "ИИ для юристов, искусственный интеллект, юридический департамент, тренинг, промпт-инжиниринг, создание и проверка документов",
  openGraph: {
    title: "Искусственный интеллект в работе юридического департамента — 3-дневный тренинг",
    description: "Тренинг за 3 дня: промпты для документов, работа с ИИ без привязки к решению. Очно 250 000 ₽, онлайн 200 000 ₽.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <SmoothScroll>
          <Providers>{children}</Providers>
        </SmoothScroll>
      </body>
    </html>
  );
}
