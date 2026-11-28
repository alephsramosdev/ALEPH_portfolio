import { ImageIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { Fragment } from "react";
import { FigmaButton } from "@/components/ui/figma/button";
import { MorphFlight } from "@/components/sections/projects/project-morph";
import { ProjectCover } from "@/components/sections/projects/projects";
import { MediaPlaceholder } from "@/components/sections/projects/projects.styles";
import { nextProjects, projectTransitionName, type Project } from "@/config/projects";
import { BackLink } from "./back-link";
import { CaseStudyScene } from "./case-study-scene";
import { galleryCell } from "./gallery-layout";
import { CaseStudyWaves } from "./case-study-waves";
import {
  Aside,
  Columns,
  Corner,
  Cover,
  Cta,
  CtaInner,
  CtaText,
  CtaTitle,
  Eyebrow,
  Fact,
  Facts,
  Frame,
  Gallery,
  Hero,
  Lead,
  Main,
  ModuleItem,
  ModuleList,
  More,
  MoreGrid,
  MoreTitle,
  Outcome,
  Outcomes,
  Section,
  SectionTitle,
  Shot,
  Story,
  Title,
  TitleRow,
} from "./case-study.styles";
import { MoreCard } from "./more-card";

/** "texto *destaque* texto" → o destaque em itálico serifado. */
function withEmphasis(text: string) {
  return text.split(/\*(.+?)\*/).map((part, index) =>
    index % 2 === 1 ? <em key={index}>{part}</em> : <Fragment key={index}>{part}</Fragment>,
  );
}

const CORNERS = ["tl", "tr", "bl", "br"] as const;

export function CaseStudy({ project }: { project: Project }) {
  const { caseStudy } = project;
  const gallery = caseStudy.gallery?.length ? caseStudy.gallery : [undefined, undefined, undefined];

  const facts = [
    { label: "Cliente", value: caseStudy.client },
    { label: "Papel", value: caseStudy.role },
    { label: "Ano", value: String(project.year) },
    { label: "Escopo", value: caseStudy.scope },
    { label: "Stack", value: project.stack },
  ];

  const outcomes = [
    { label: "Problema", text: caseStudy.problem },
    { label: "Solução", text: caseStudy.solution },
    { label: "Resultado", text: caseStudy.result },
  ];

  return (
    <CaseStudyScene slug={project.slug}>
      <Hero aria-labelledby="projeto-titulo">
        <CaseStudyWaves color={project.accent} />
        <Frame>
          <TitleRow>
            <Title id="projeto-titulo" data-enter="title">
              {project.title}
            </Title>
            <BackLink slug={project.slug} />
          </TitleRow>

          <Columns>
            <Aside>
              {/* Mesmo nome do card da home: a mídia voa de lá até aqui. */}
              <MorphFlight name={projectTransitionName(project.slug)}>
                <Cover>
                  <ProjectCover project={project} sizes="(min-width: 1024px) 400px, 100vw" />
                  {CORNERS.map((corner) => (
                    <Corner key={corner} data-corner={corner} aria-hidden>
                      +
                    </Corner>
                  ))}
                </Cover>
              </MorphFlight>

              <Facts>
                {facts.map((fact) => (
                  <Fact key={fact.label} data-enter="fact">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </Fact>
                ))}
                {project.href && (
                  <Fact data-enter="fact">
                    <dt>Site</dt>
                    <dd>
                      <a href={project.href} target="_blank" rel="noopener noreferrer">
                        Visitar ↗
                      </a>
                    </dd>
                  </Fact>
                )}
                {!project.href && project.privateUrl && (
                  <Fact data-enter="fact">
                    <dt>Site</dt>
                    <dd>URL privada</dd>
                  </Fact>
                )}
              </Facts>
            </Aside>

            <Main>
              <Eyebrow data-enter="text">
                <span>{project.category}</span>
                <span aria-hidden>·</span>
                <span>{project.year}</span>
              </Eyebrow>
              <Lead data-enter="text">{caseStudy.lead}</Lead>
              <Story data-enter="text">{withEmphasis(caseStudy.story)}</Story>

              <Outcomes>
                {outcomes.map((outcome) => (
                  <Outcome key={outcome.label} data-enter="outcome">
                    <h2>{outcome.label}</h2>
                    <p>{outcome.text}</p>
                  </Outcome>
                ))}
              </Outcomes>
            </Main>
          </Columns>
        </Frame>
      </Hero>

      {caseStudy.modules?.length ? (
        <Section aria-labelledby="modulos-titulo">
          <Frame>
            <SectionTitle id="modulos-titulo">Módulos em destaque</SectionTitle>
            <ModuleList>
              {caseStudy.modules.map((module) => (
                <ModuleItem key={module.name} data-module="">
                  <h3>{module.name}</h3>
                  <p>{module.description}</p>
                </ModuleItem>
              ))}
            </ModuleList>
          </Frame>
        </Section>
      ) : null}

      <Section aria-labelledby="galeria-titulo">
        <Frame>
          <SectionTitle id="galeria-titulo">Do projeto</SectionTitle>
          <Gallery>
            {gallery.map((src, index) => (
              <Shot key={src ?? index} data-shot="" cell={galleryCell(index, gallery.length)}>
                <div>
                  {src ? (
                    <Image
                      src={src}
                      alt={`${project.title}: imagem ${index + 1}`}
                      fill
                      sizes={
                        ["largo", "faixa"].includes(galleryCell(index, gallery.length))
                          ? "(min-width: 1440px) 1280px, 100vw"
                          : "(min-width: 768px) 50vw, 100vw"
                      }
                      quality={90}
                    />
                  ) : (
                    <MediaPlaceholder tone={project.tone}>
                      <ImageIcon size={28} weight="light" aria-hidden />
                      imagem em breve
                    </MediaPlaceholder>
                  )}
                </div>
              </Shot>
            ))}
          </Gallery>
        </Frame>
      </Section>

      <Cta aria-labelledby="chamada-titulo">
        <Frame>
          <CtaInner data-enter="cta">
            <div>
              <CtaTitle id="chamada-titulo" data-enter="cta-text">
                Tem algo que <em>vale a pena</em> construir?
              </CtaTitle>
              <CtaText data-enter="cta-text">
                Pego poucos projetos por vez, para cada um ter minha atenção
                inteira. Me conta o que você tem em mente.
              </CtaText>
            </div>
            <FigmaButton href="/#contato" transitionTypes={["nav-back"]}>
              Começar um projeto
            </FigmaButton>
          </CtaInner>
        </Frame>
      </Cta>

      <More aria-labelledby="mais-titulo">
        <Frame>
          <MoreTitle id="mais-titulo">Mais projetos</MoreTitle>
          <MoreGrid>
            {nextProjects(project.slug, 2).map((next) => (
              <MoreCard key={next.slug} project={next}>
                <ProjectCover project={next} sizes="(min-width: 768px) 45vw, 100vw" />
              </MoreCard>
            ))}
          </MoreGrid>
        </Frame>
      </More>
    </CaseStudyScene>
  );
}
