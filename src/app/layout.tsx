import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageContext";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Таямніцы Беларусі — Виртуальная экскурсия по заповедной природе",
  description:
    "Интерактивная виртуальная экскурсия по самым сокровенным природным уголкам Беларуси: заповедники, национальные парки, озёра и болота.",
  keywords: [
    "Беларусь",
    "природа",
    "заповедники",
    "Беловежская пуща",
    "виртуальная экскурсия",
    "патриотическое воспитание",
  ],
  openGraph: {
    title: "Таямніцы Беларусі",
    description:
      "Интерактивная виртуальная экскурсия по заповедной природе Беларуси",
    locale: "ru_BY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
