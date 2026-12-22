import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Avatar from "@/components/Avatar";
import Experience, { Education } from "@/components/Experience";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    alternates: {
      canonical: "/" + locale,
      languages: { es: "/es", en: "/en" },
    },
    description:
      locale === "es"
        ? "Portfolio de Julieta Ailyn Mosquera, desarrollo de software e inteligencia artificial aplicada."
        : "Julieta Ailyn Mosquera’s software engineering and applied AI portfolio.",
  };
}
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return (
    <>
      <section className="hero wrap">
        <div className="intro">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>
            Julieta Ailyn
            <br />
            <span>Mosquera.</span>
          </h1>
          <p className="role">{t("role")}</p>
          <p className="lead">{t("intro")}</p>
          <div className="actions">
            <Link className="button primary" href="#projects">
              {t("projects")} <span>↗</span>
            </Link>
            <Link className="button secondary" href={"/" + locale + "/cv"}>
              {t("cv")} <span>↓</span>
            </Link>
          </div>
          <div className="heroMeta">
            <span className="dot" /> Argentina <span>·</span> {t("focus")}
          </div>
        </div>
        <Avatar label={t("avatar")} />
      </section>
      <section id="projects" className="wrap section">
        <div className="sectionHeading">
          <p className="eyebrow">{t("selected")}</p>
          <h2>{t("projects")}</h2>
          <p>{t("projectIntro")}</p>
        </div>
        <article className="featured">
          <div className="projectCopy">
            <p className="eyebrow">01 / Agentic AI</p>
            <h3>Clara</h3>
            <p>{t("clara")}</p>
            <div className="tags">
              <span>TypeScript</span>
              <span>Python</span>
              <span>Ollama</span>
              <span>Docker</span>
            </div>
            <Link className="textLink" href={"/" + locale + "/projects/clara"}>
              {t("caseStudy")} ↗
            </Link>
          </div>
          <Link
            className="projectImage"
            href={"/" + locale + "/projects/clara"}
            aria-label={t("caseStudy") + " Clara"}
          >
            <Image
              src={`/clara/clara-${locale}-overview.png`}
              alt={t("claraAlt")}
              width={1440}
              height={900}
            />
          </Link>
        </article>
        <article className="studio">
          <div>
            <p className="eyebrow">02 / {t("publicSector")}</p>
            <h3>UNDAV × OCEBA</h3>
            <p>{t("undav")}</p>
            <div className="tags">
              <span>Next.js</span>
              <span>Fastify</span>
              <span>PostgreSQL</span>
              <span>Docker Compose</span>
            </div>
            <Link
              className="textLink"
              href={"/" + locale + "/projects/undav-oceba"}
            >
              {t("caseStudy")} ↗
            </Link>
          </div>
        </article>
        <article className="studio">
          <div>
            <p className="eyebrow">03 / {t("digitalProducts")}</p>
            <h3>
              Ailyn Labs<span>.</span>
            </h3>
            <p>{t("labs")}</p>
            <Link
              className="textLink"
              href={"/" + locale + "/projects/ailyn-labs"}
            >
              {t("caseStudy")} ↗
            </Link>
          </div>
          <div className="studioMark" aria-hidden="true">
            al<span>.</span>
          </div>
        </article>
      </section>
      <section id="experience" className="wrap section">
        <div className="sectionHeading">
          <p className="eyebrow">{t("career")}</p>
          <h2>{t("experience")}</h2>
        </div>
        <Experience locale={locale} />
      </section>
      <section className="wrap section skills">
        <div>
          <p className="eyebrow">{t("toolkit")}</p>
          <h2>{t("skills")}</h2>
        </div>
        <div className="skillGrid">
          {[
            ["Frontend", "React · Next.js · TypeScript · JavaScript"],
            ["Backend", "Node.js · Express · Fastify · Python · .NET · Kotlin"],
            ["Data", "PostgreSQL · SQL Server · SQLite"],
            [
              "Applied AI",
              "LLMs · Embeddings · Agent orchestration · Model evaluation",
            ],
            ["Engineering", "Docker · Git · GitHub Actions"],
            [t("training"), "LangGraph · LangChain · AWS · Kubernetes"],
          ].map(([name, items]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{items}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <Education locale={locale} />
      </section>
      <section id="contact" className="wrap section contact">
        <p className="eyebrow">{t("contact")}</p>
        <h2>{t("connect")}</h2>
        <p>{t("contactCopy")}</p>
        <div className="actions">
          <a className="button primary" href="mailto:julietaailyn01@gmail.com">
            {t("email")} ↗
          </a>
          <a
            className="button primary"
            href="https://www.linkedin.com/in/julietaailyn"
          >
            LinkedIn ↗
          </a>
          <a
            className="button secondary"
            href="https://github.com/julietaailyn01"
          >
            GitHub ↗
          </a>
        </div>
      </section>
    </>
  );
}
