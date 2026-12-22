import Experience, { Education } from "@/components/Experience";
import { getTranslations } from "next-intl/server";
import PrintButton from "@/components/PrintButton";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title: "CV",
    alternates: {
      canonical: "/" + locale + "/cv",
      languages: { es: "/es/cv", en: "/en/cv" },
    },
  };
}
export default async function CV({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return (
    <article className="wrap section cv">
      <div className="cvHeader">
        <div>
          <p className="eyebrow">Curriculum vitae</p>
          <h1>Julieta Ailyn Mosquera</h1>
          <p>{t("role")}</p>
        </div>
        <div className="cvActions">
          <a
            className="button secondary"
            href={`/cv/julieta-mosquera-${locale}.pdf`}
            download
          >
            {t("download")}
          </a>
          <PrintButton label={t("print")} />
        </div>
      </div>
      <p>{t("intro")}</p>
      <h2>{t("experience")}</h2>
      <Experience locale={locale} />
      <h2>{t("skills")}</h2>
      <p>
        React · Next.js · TypeScript · JavaScript · Node.js · Express · Fastify
        · Python · .NET · Kotlin · PostgreSQL · SQL Server · SQLite · Docker ·
        Git · GitHub Actions
      </p>
      <Education locale={locale} />
      <h2>{t("projects")}</h2>
      <p>Clara — {t("clara")}</p>
      <p>UNDAV × OCEBA — {t("undav")}</p>
      <p>Ailyn Labs — {t("labs")}</p>
      <h2>{t("contact")}</h2>
      <a href="mailto:julietaailyn01@gmail.com">
        julietaailyn01@gmail.com
      </a> · <a href="https://www.linkedin.com/in/julietaailyn">LinkedIn</a> ·{" "}
      <a href="https://github.com/julietaailyn01">GitHub</a>
    </article>
  );
}
