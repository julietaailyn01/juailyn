import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale, getMessages } from "next-intl/server";
import Header from "@/components/Header";
import "@fontsource-variable/geist";
import "../globals.css";

import { portfolioMetadata } from "../metadata";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return portfolioMetadata((await params).locale);
}
export function generateStaticParams() {
  return [{ locale: "es" }, { locale: "en" }];
}
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(["es", "en"], locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Header locale={locale} />
          <main id="main">{children}</main>
          <footer>
            <span>© {new Date().getFullYear()} Julieta Ailyn Mosquera</span>
            <a href="https://github.com/julietaailyn01">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/julietaailyn">LinkedIn ↗</a>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
