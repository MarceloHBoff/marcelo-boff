import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";

import { htmlLang, i18n, isLocale } from "@/../i18n.config";
import Effects from "@/components/Effects";
import Header from "@/components/Header";
import { getDictionary } from "@/lib/dictionary";

import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const { metadata } = await getDictionary(lang);

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const { footer } = await getDictionary(lang);

  return (
    <html
      lang={htmlLang[lang]}
      className={`${inter.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans">
        <Effects />
        <Header lang={lang} />

        {children}

        <footer className="border-t border-line bg-ink">
          <div className="mx-auto flex max-w-[1120px] flex-wrap justify-between gap-2 px-6 py-8 text-sm text-muted">
            <span>© {new Date().getFullYear()} Marcelo Boff</span>
            <span>{footer}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
