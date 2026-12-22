import type { Metadata } from "next";
export function portfolioMetadata(locale: string): Metadata {
  const title = "Julieta Ailyn Mosquera | Senior Full Stack Developer";
  const description =
    locale === "es"
      ? "Desarrolladora Full Stack Senior, IA aplicada y Machine Learning. Proyectos Clara, UNDAV × OCEBA y Ailyn Labs."
      : "Senior Full Stack Developer, applied AI and machine learning. Clara, UNDAV × OCEBA and Ailyn Labs projects.";
  return {
    metadataBase: new URL("https://juailyn.vercel.app"),
    title: { default: title, template: "%s | Julieta Ailyn Mosquera" },
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: "/" + locale,
      locale: locale === "es" ? "es_AR" : "en_US",
      images: [{ url: "/share.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/share.png"],
    },
  };
}
