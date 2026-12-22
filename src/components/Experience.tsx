import { useTranslations } from "next-intl";
const experience = [
  {
    company: "Universidad Nacional de Avellaneda (UNDAV)",
    date: [
      "Sep. 2026 – actualidad · dic. 2025 – sep. 2026",
      "Sep. 2026 – present · Dec. 2025 – Sep. 2026",
    ],
    role: [
      "Desarrolladora Full Stack Senior; anteriormente UX/UI Designer y Frontend Developer",
      "Senior Full Stack Developer; previously UX/UI Designer & Frontend Developer",
    ],
    description: [
      "Desarrollo desde cero de un sistema de control para OCEBA, desde diseño UX/UI y prototipado hasta frontend y backend. React, Next.js, TypeScript, Fastify, APIs REST, validaciones y PostgreSQL en Docker Compose.",
      "Greenfield regulatory control system for OCEBA, from UX/UI design and prototyping to frontend and backend development. React, Next.js, TypeScript, Fastify, REST APIs, validation workflows and PostgreSQL in Docker Compose.",
    ],
  },
  {
    company: "Freelance",
    date: ["Dic. 2024 – actualidad", "Dec. 2024 – present"],
    role: [
      "Desarrolladora Full Stack (jornada parcial)",
      "Full Stack Developer (part-time)",
    ],
    description: [
      "Aplicaciones web a medida y sitios institucionales con React, Next.js, TypeScript, .NET y SQL Server, incluyendo autenticación y UX/UI.",
      "Custom web applications and institutional sites with React, Next.js, TypeScript, .NET and SQL Server, including authentication and UX/UI.",
    ],
  },
  {
    company: "Bechsud Argentina",
    date: ["May. 2023 – nov. 2024", "May 2023 – Nov. 2024"],
    role: ["Desarrolladora Frontend", "Frontend Developer"],
    description: [
      "Mantenimiento y evolución frontend de una plataforma de lubricación industrial, con mejoras de interfaz y funcionalidad.",
      "Maintained and enhanced an industrial lubrication platform, improving the frontend interface and functionality.",
    ],
  },
  {
    company: "Argenmining",
    date: ["May. 2021 – sep. 2022", "May 2021 – Sep. 2022"],
    role: ["Desarrolladora Full Stack", "Full Stack Developer"],
    description: [
      "Plataforma de gestión de equipos con React, Redux, Node.js, Express y TypeScript.",
      "Equipment management platform with React, Redux, Node.js, Express and TypeScript.",
    ],
  },
];
export default function Experience({ locale }: { locale: string }) {
  const i = locale === "en" ? 1 : 0;
  return (
    <div className="timeline">
      {experience.map((e) => (
        <article key={e.company}>
          <div className="timelineDate">{e.date[i]}</div>
          <div>
            <h3>{e.role[i]}</h3>
            <p className="company">{e.company}</p>
            <p>{e.description[i]}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Education({ locale }: { locale: string }) {
  const i = locale === "en" ? 1 : 0;
  const t = useTranslations("home");
  const courses = [
    ["Machine Learning — DeepLearning.AI", "2026"],
    ["DevOps — Udemy", "2026"],
    ["Python — Santander Open Academy", "2025"],
    ["Data Analysis with Python — Cognitive Class", "2024"],
    [
      i ? "English C1 — EF SET (64/100)" : "Inglés C1 — EF SET (64/100)",
      "2023",
    ],
  ];
  return (
    <div className="education">
      <h3>{t("education")}</h3>
      <p>
        <strong>
          {i ? "Computer Engineering" : "Ingeniería en Informática"}
        </strong>{" "}
        — Universidad Nacional de Avellaneda (UNDAV) ·{" "}
        {i ? "2024 – present" : "2024 – actualidad"}
      </p>
      <p>
        {i
          ? "Full Stack Development Bootcamp — SoyHenry (completed); Teaching Assistant — Henry (2023)."
          : "Bootcamp Full Stack — SoyHenry (finalizado); Teaching Assistant — Henry (2023)."}{" "}
      </p>
      <p>
        {i
          ? "Spanish (native) · English (C1)"
          : "Español (nativo) · Inglés (C1)"}
      </p>
      <h3>{t("training")}</h3>
      <ul>
        {courses.map(([title, year]) => (
          <li key={title}>
            {title} <span>{year}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
