import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Мой блог',
  description: 'Блог о разработке, Next.js и жизни программиста',
  keywords: ['nextjs', 'react', 'разработка', 'программирование'],
  openGraph: {
    title: 'Мой блог',
    description: 'Блог о разработке и технологиях',
    type: 'website',
    locale: 'ru_RU'
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
