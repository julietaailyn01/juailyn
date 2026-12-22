"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useSyncExternalStore } from "react";
function getTheme() {
  return (
    localStorage.getItem("theme") ??
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
}
function subscribe(callback: () => void) {
  const media = matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("themechange", callback);
  window.addEventListener("storage", callback);
  media.addEventListener("change", callback);
  return () => {
    window.removeEventListener("themechange", callback);
    window.removeEventListener("storage", callback);
    media.removeEventListener("change", callback);
  };
}
export default function Header({ locale }: { locale: string }) {
  const t = useTranslations("nav");
  const path = usePathname();
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");
  const dark = theme === "dark";
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    document.cookie =
      "portfolio_locale=" + locale + "; Path=/; Max-Age=31536000; SameSite=Lax";
  }, [locale]);
  function toggle() {
    localStorage.setItem("theme", dark ? "light" : "dark");
    window.dispatchEvent(new Event("themechange"));
  }
  return (
    <>
      <a className="skip" href="#main">
        {t("skip")}
      </a>
      <header className="header">
        <Link
          className="brand"
          href={"/" + locale}
          aria-label="Julieta Ailyn Mosquera"
        >
          <span className="brandMark">
            ja<span>.</span>
          </span>
          <span>Julieta Ailyn</span>
        </Link>
        <nav aria-label={t("navigation")}>
          <Link href={"/" + locale + "#projects"}>{t("projects")}</Link>
          <Link href={"/" + locale + "#experience"}>{t("experience")}</Link>
          <Link href={"/" + locale + "#contact"}>{t("contact")}</Link>
        </nav>
        <div className="headerActions">
          <Link
            className="language"
            href={path.replace(
              /^\/(es|en)(?=\/|$)/,
              "/" + (locale === "es" ? "en" : "es"),
            )}
            lang={locale === "es" ? "en" : "es"}
            aria-label={t("switchLanguage")}
          >
            {locale === "es" ? "EN" : "ES"}
          </Link>
          <button
            className="theme"
            onClick={toggle}
            aria-label={t("theme")}
            aria-pressed={dark}
          >
            {dark ? "☀" : "◐"}
          </button>
        </div>
      </header>
    </>
  );
}
