import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study/case-study";
import { PageTransition } from "@/components/layout/page-transition";
import { getProject, projectPath, projects } from "@/config/projects";
import { createPageMetadata } from "@/lib/seo/metadata";

/**
 * A navegação para cá espera a página inteira (sem <Suspense> de fallback) de
 * propósito: a capa precisa renderizar no mesmo commit da navegação para a
 * mídia do card voar até ela (com um fallback no meio, o par se perde). As
 * páginas são todas pré-renderizadas no build e os links fazem prefetch
 * completo, então em produção a troca é imediata do mesmo jeito.
 */
export const instant = false;

/** Todas as páginas de projeto são geradas no build. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return createPageMetadata({
    title: project.title,
    description: project.caseStudy.lead,
    path: projectPath(project.slug),
  });
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <PageTransition>
      <CaseStudy project={project} />
    </PageTransition>
  );
}
