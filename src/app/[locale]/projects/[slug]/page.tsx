import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
export function generateStaticParams() {
  return [{ slug: "clara" }, { slug: "ailyn-labs" }, { slug: "undav-oceba" }];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  return {
    title:
      slug === "clara"
        ? "Clara"
        : slug === "undav-oceba"
          ? "UNDAV × OCEBA"
          : "Ailyn Labs",
    description: (await getTranslations({ locale, namespace: "case" }))(
      slug === "clara"
        ? "claraIntro"
        : slug === "undav-oceba"
          ? "undavIntro"
          : "labsIntro",
    ),
    alternates: {
      canonical: "/" + locale + "/projects/" + slug,
      languages: { es: "/es/projects/" + slug, en: "/en/projects/" + slug },
    },
  };
}
export default async function Project({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!["clara", "ailyn-labs", "undav-oceba"].includes(slug)) notFound();
  const t = await getTranslations({ locale, namespace: "case" });
  const clara = slug === "clara";
  const undav = slug === "undav-oceba";
  return (
    <article className="wrap casePage">
      <Link className="back" href={"/" + locale + "#projects"}>
        ← {t("back")}
      </Link>
      <p className="eyebrow">
        {clara
          ? "Agentic AI / Local-first"
          : undav
            ? locale === "es"
              ? "Ingeniería de software / Sector público"
              : "Software engineering / Public sector"
            : "Digital product studio"}
      </p>
      <h1>
        {clara ? "Clara" : undav ? "UNDAV × OCEBA" : "Ailyn Labs"}
        <span>.</span>
      </h1>
      <p className="lead">
        {t(clara ? "claraIntro" : undav ? "undavIntro" : "labsIntro")}
      </p>
      {clara ? (
        <>
          <div className="actions">
            <a
              className="button primary"
              href="https://github.com/julietaailyn01/clara-agentic-ai"
            >
              GitHub ↗
            </a>
            <a
              className="button secondary"
              href="https://github.com/julietaailyn01/clara-agentic-ai/actions/runs/51121479009"
            >
              GitHub Actions ↗
            </a>
          </div>
          <div className="videoFrame">
            <video
              key={locale}
              controls
              playsInline
              preload="metadata"
              poster={`/clara/clara-${locale}-overview.png`}
              src={`/clara/clara-demo-${locale}.mp4`}
            >
              <track
                kind="captions"
                src={`/clara/clara-demo-${locale}.vtt`}
                srcLang={locale}
                label={locale === "es" ? "Español" : "English"}
              />
            </video>
            <p>{t("demoNote")}</p>
          </div>
          <section>
            <h2>{t("architecture")}</h2>
            <div className="architecture" aria-label={t("architecture")}>
              <div>React UI</div>
              <span>↓</span>
              <div>TypeScript HTTP · SQLite · Permission broker</div>
              <span>↓</span>
              <div>Python agent · Ollama · GPU leases · Docker</div>
            </div>
            <p>{t("architectureCopy")}</p>
          </section>
          <section>
            <h2>{t("evidence")}</h2>
            <div className="evidence">
              <div>
                <strong>113</strong>
                <span>Node.js</span>
              </div>
              <div>
                <strong>34</strong>
                <span>Python</span>
              </div>
              <div>
                <strong>4</strong>
                <span>Frontend tests</span>
              </div>
            </div>
            <p>{t("evidenceCopy")}</p>
            <p>{t("totalTests")}</p>
            <h3>{t("benchmark")}</h3>
            <div
              className="tableScroll"
              tabIndex={0}
              role="region"
              aria-label={t("benchmark")}
            >
              <table>
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>{t("shared")} /22</th>
                    <th>{t("new")} /9</th>
                    <th>{t("advanced")} /12</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Qwen3 14B", 22, 6, 9],
                    ["Qwen3.5 9B", 20, 8, 7],
                    ["Gemma 4 E4B", 22, 8, 5],
                  ].map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td key={i}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{t("benchmarkNote")}</p>
          </section>
          <section>
            <h2>{t("gallery")}</h2>
            <div className="gallery">
              {[
                "overview",
                "assistant",
                "workflow",
                "workflow-draft",
                "memory",
                "approval",
                "coding",
                "activity",
                "infrastructure",
                "isolation",
              ].map((name) => (
                <figure key={name}>
                  <a
                    href={`/clara/clara-${locale}-${name}.png`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Image
                      src={`/clara/clara-${locale}-${name}.png`}
                      alt={t("screenshot") + " " + name}
                      width={1440}
                      height={900}
                    />
                  </a>
                  <figcaption>{t(`screens.${name}`)}</figcaption>
                </figure>
              ))}
            </div>
          </section>
          <section>
            <h2>{t("limits")}</h2>
            <p>{t("limitsCopy")}</p>
          </section>
        </>
      ) : undav ? (
        <>
          <section>
            <h2>{t("undavContribution")}</h2>
            <p>{t("undavRole")}</p>
          </section>
          <section>
            <h2>{t("architecture")}</h2>
            <div className="architecture" aria-label={t("architecture")}>
              <div>React · Next.js · TypeScript</div>
              <span>↓</span>
              <div>REST API · Fastify · TypeScript</div>
              <span>↓</span>
              <div>PostgreSQL · Docker Compose</div>
            </div>
            <p>{t("undavScope")}</p>
          </section>
          <section>
            <h2>{t("limits")}</h2>
            <p>{t("undavPrivacy")}</p>
          </section>
        </>
      ) : (
        <section className="labsCase">
          <h2>{t("studio")}</h2>
          <p>{t("studioCopy")}</p>
          <a
            className="button primary"
            href={`https://ailynlabs.com/${locale}/`}
          >
            {t("website")} ↗
          </a>
          <section className="studio">
            <div>
              <p className="eyebrow">{t("comingSoon")}</p>
              <h3>Conjura Artemora</h3>
              <p>{t("artemora")}</p>
              <div className="tags">
                <span>Android</span>
                <span>Java</span>
                <span>WebView</span>
              </div>
              <a
                className="textLink"
                href={
                  locale === "es"
                    ? "https://ailynlabs.com/es/proyectos/artemora/"
                    : "https://ailynlabs.com/en/work/artemora/"
                }
              >
                {t("website")} ↗
              </a>
            </div>
          </section>
        </section>
      )}
    </article>
  );
}
