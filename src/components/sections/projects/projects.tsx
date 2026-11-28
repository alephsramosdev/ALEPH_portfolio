import type { CSSProperties } from "react";
import { WideContainer } from "@/components/layout/wide-container";
import { ScribbleTitle } from "@/components/ui/scribble-title";
import { PROJECT_KINDS, projects, type Project } from "@/config/projects";
import { ProjectMedia } from "./project-media";
import { ProjectPoster } from "./project-poster";
import { ProjectMorph } from "./project-morph";
import { ProjectsGrid } from "./projects-grid";
import {
  Card,
  CardLink,
  Category,
  Description,
  MediaFrame,
  MediaInner,
  Meta,
  ProjectsSection,
  Title,
  TitleRow,
} from "./projects.styles";

/** Quantos projetos aparecem antes do "carregar todos". */
const INITIAL = 4;

/** Opções do filtro: "Todos" e cada categoria que tem projeto, com a contagem. */
const FILTERS = [
  { value: "todos", label: "Todos", count: projects.length },
  ...PROJECT_KINDS.map(({ kind, label }) => ({
    value: kind,
    label,
    count: projects.filter((project) => project.kind === kind).length,
  })).filter((option) => option.count > 0),
];

/** Mídia 4:3 do projeto (vídeo, imagem ou o espaço reservado na cor dele). */
export function ProjectCover({ project, sizes }: { project: Project; sizes?: string }) {
  return project.media ? (
    <ProjectMedia media={project.media} alt={`Prévia do projeto ${project.title}`} sizes={sizes} />
  ) : (
    <ProjectPoster project={project} />
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card
      id={`projeto-${project.slug}`}
      data-card=""
      style={project.accent ? ({ "--project-accent": project.accent } as CSSProperties) : undefined}
    >
      <CardLink slug={project.slug} origin="list" prefetch>
        {/* A mídia "voa" até virar a capa da página do projeto (e volta). */}
        <ProjectMorph slug={project.slug} origin="list">
          <MediaFrame data-media="">
            <MediaInner data-media-inner="">
              <ProjectCover project={project} />
            </MediaInner>
          </MediaFrame>
        </ProjectMorph>
        <TitleRow data-reveal="">
          <Title>{project.title}</Title>
          <Category>{project.category}</Category>
        </TitleRow>
        <Description data-reveal="">{project.description}</Description>
        <Meta data-reveal="">
          {project.stack} · {project.year}
        </Meta>
      </CardLink>
    </Card>
  );
}

export function Projects() {
  return (
    <ProjectsSection id="projetos" aria-labelledby="projetos-titulo">
      <WideContainer>
        <ProjectsGrid
          initial={INITIAL}
          slugs={projects.map((project) => project.slug)}
          kinds={projects.map((project) => project.kind)}
          filters={FILTERS}
          title={<ScribbleTitle id="projetos-titulo">projetos</ScribbleTitle>}
        >
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ProjectsGrid>
      </WideContainer>
    </ProjectsSection>
  );
}
