import { existsSync } from "node:fs";
import path from "node:path";
import { Container } from "@/components/layout/container";
import { Accent } from "@/components/ui/accent";
import { FigmaButton } from "@/components/ui/figma/button";
import { SplitLetters, SplitWords, textOf } from "@/components/ui/split-letters";
import { Emphasis } from "@/components/ui/text";
import { projects } from "@/config/projects";
import { asset } from "@/lib/asset";
import { siteConfig } from "@/config/site";
import { HeroIntro } from "./hero-intro";
import { HeroWheel, type WheelCard } from "./hero-wheel";
import { Actions, Content, Glow, Headline, HeadlineLine, Lead } from "./hero.styles";

/** Cards da roda: só a versão mobile de cada projeto (num iPhone, na cor dele). */
/** Imagem do card da roda: por enquanto o molde cinza (design/grids/<slug>/roda.svg). */
const WHEEL_IMAGE = "molde-roda.png";
const hasWheelImage = (slug: string) => existsSync(path.join(process.cwd(), "public/projects", slug, WHEEL_IMAGE));

/** Projetos com imagem da roda primeiro; sem ela, o card usa o pôster na cor do projeto. */
const wheelCards: WheelCard[] = projects
  .map((project) => ({
    id: project.slug,
    title: project.title,
    category: project.category,
    tone: project.tone,
    image: hasWheelImage(project.slug) ? asset(`/projects/${project.slug}/${WHEEL_IMAGE}`) : undefined,
  }))
  .sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));

/**
 * Título em 3 linhas fixas, uma cor da marca em cada: azul, marca-texto
 * amarelo e azul de novo.
 */
const headline = (
  <>
    <HeadlineLine data-line="">
      Crio <Accent tone="azure">sistemas</Accent> que
    </HeadlineLine>{" "}
    <HeadlineLine data-line="">
      <Emphasis>parecem</Emphasis> <Accent tone="yolk">simples</Accent>,
    </HeadlineLine>{" "}
    <HeadlineLine data-line="">
      mesmo quando <Accent tone="azure">não</Accent> são.
    </HeadlineLine>
  </>
);

export function Hero() {
  const [firstName] = siteConfig.author.name.split(" ");

  return (
    <HeroIntro>
      <Glow aria-hidden data-anim="glow" />
      <HeroWheel cards={wheelCards} />
      <Container>
        <Content>
          <Headline id="hero-title" data-anim="headline" aria-label={textOf(headline)}>
            <SplitLetters copy={false}>{headline}</SplitLetters>
          </Headline>
          <Lead data-anim="lead">
            {/* Uma string só: "Aleph," fica numa palavra e não quebra na vírgula. */}
            <SplitWords>
              {`Sou ${firstName}, desenvolvedor de software. Transformo processos complexos em produtos claros, rápidos e fáceis de usar.`}
            </SplitWords>
          </Lead>
          <Actions data-anim="cta">
            <FigmaButton href="#projetos" cursorName={firstName}>
              Conheça meu trabalho
            </FigmaButton>
          </Actions>
        </Content>
      </Container>
    </HeroIntro>
  );
}
