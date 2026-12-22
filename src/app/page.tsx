import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
export const metadata: Metadata = { title: "Julieta Ailyn Mosquera" };
export default async function Home() {
  const locale = (await cookies()).get("portfolio_locale")?.value;
  redirect(locale === "en" ? "/en" : "/es");
}
