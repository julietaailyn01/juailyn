import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["es", "en"].flatMap((locale) =>
    [
      "",
      "/projects/clara",
      "/projects/ailyn-labs",
      "/projects/undav-oceba",
      "/cv",
    ].map((path) => ({
      url: "https://juailyn.vercel.app/" + locale + path,
    })),
  );
}
