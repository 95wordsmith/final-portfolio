import type { MetadataRoute } from "next";
import { site } from "@/content/profile";
import { caseStudies } from "@/content/work";
import { notes } from "@/content/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/resume",
    "/notes",
    ...caseStudies.map((c) => `/work/${c.slug}`),
    ...notes.map((n) => `/notes/${n.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
