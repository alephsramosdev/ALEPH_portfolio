import { WideContainer } from "@/components/layout/wide-container";
import { ScribbleTitle } from "@/components/ui/scribble-title";
import { projects, type Project } from "@/config/projects";
import { ProjectMedia } from "./project-media";
import { ProjectPoster } from "./project-poster";
import { ProjectMorph } from "./project-morph";
import { ProjectsGrid } from "./projects-grid";
import {
  Card,
  CardLink,
  Category,
  Description,
  Header,
  MediaFrame,
  MediaInner,
  Meta,
  ProjectsSection,
  Title,
  TitleRow,
} from "./projects.styles";

/** Quantos projetos aparecem antes do "carregar todos". */
const INITIAL = 4;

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
    <Card id={`projeto-${project.slug}`} data-card="">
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
        <Header>
          <ScribbleTitle id="projetos-titulo">projetos</ScribbleTitle>
        </Header>
        <ProjectsGrid initial={INITIAL} slugs={projects.map((project) => project.slug)}>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ProjectsGrid>
      </WideContainer>
    </ProjectsSection>
  );
}
