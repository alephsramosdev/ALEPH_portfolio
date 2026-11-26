import { Container } from "@/components/layout/container";
import { Accent } from "@/components/ui/accent";
import { FigmaButton } from "@/components/ui/figma/button";
import { SplitLetters, SplitWords, textOf } from "@/components/ui/split-letters";
import { Emphasis } from "@/components/ui/text";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { HeroIntro } from "./hero-intro";
import { HeroWheel, type WheelCard } from "./hero-wheel";
import { Actions, Content, Glow, Headline, HeadlineLine, Lead } from "./hero.styles";

/** Cards da roda: os projetos (pôster/foto quando houver, senão a cor). */
const wheelCards: WheelCard[] = projects.map((project) => ({
  id: project.slug,
  title: project.title,
  category: project.category,
  tone: project.tone,
  image:
    project.media?.kind === "image"
      ? project.media.src
      : project.media?.kind === "video"
        ? project.media.poster
        : undefined,
}));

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
