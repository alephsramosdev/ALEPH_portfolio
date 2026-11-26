import type { MetadataRoute } from "next";
import { projectPath, projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

/** Rotas públicas: a home e a página de cada projeto. */
const routes: { path: `/${string}`; priority: number }[] = [
  { path: "/", priority: 1 },
  ...projects.map((project) => ({ path: projectPath(project.slug), priority: 0.8 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
