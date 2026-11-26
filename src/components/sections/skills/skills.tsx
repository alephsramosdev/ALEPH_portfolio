import { WideContainer } from "@/components/layout/wide-container";
import { Accent } from "@/components/ui/accent";
import { FigmaButton } from "@/components/ui/figma/button";
import { ScribbleTitle } from "@/components/ui/scribble-title";
import { EdgeLine } from "@/components/ui/edge-line";
import { NoWrap } from "@/components/ui/no-wrap";
import { SplitWords } from "@/components/ui/split-letters";
import { SkillsAccordion, type SkillItem } from "./skills-accordion";
import { SkillsScene } from "./skills-scene";
import {
  Actions,
  Header,
  Intro,
  Layout,
  Statement,
} from "./skills.styles";

/** Na ordem da referência; o 1º começa aberto e a rolagem passa por todos. */
const skills: SkillItem[] = [
  {
    title: "Front-end",
    description:
      "Interfaces rápidas e acessíveis com React, Next.js e TypeScript, do pixel ao deploy.",
  },
  {
    title: "UI & design de interfaces",
    description:
      "Do Figma ao código, com design systems que mantêm tudo coerente de ponta a ponta.",
  },
  {
    title: "Interação & motion",
    description:
      "Animações com timing natural, que dão vida às páginas sem fazer barulho.",
  },
  {
    title: "Back-end & APIs",
    description:
      "Regras de negócio e APIs em Node.js, com dados consistentes em PostgreSQL e Redis.",
  },
  {
    title: "IA & automação",
    description:
      "Fluxos com Claude e automações que tiram o trabalho repetitivo do caminho.",
  },
];

export function Skills() {
  return (
    <SkillsScene>
      <WideContainer>
        <Layout>
          <Intro>
            <Header>
              <ScribbleTitle id="habilidades-titulo">habilidades</ScribbleTitle>
            </Header>
            <Statement data-anim="statement">
              <SplitWords>
                Um desenvolvedor de produto apaixonado por{" "}
                <NoWrap>
                  <Accent tone="azure">sistemas</Accent>,
                </NoWrap>{" "}
                pelos <Accent tone="yolk">detalhes</Accent> e pela sensação de
                uma interface{" "}
                <NoWrap>
                  <Accent tone="azure">bem-feita</Accent>.
                </NoWrap>
              </SplitWords>
            </Statement>

            <Actions data-anim="cta">
              <FigmaButton href="#contato">
                Fale comigo
              </FigmaButton>
            </Actions>
          </Intro>

          <SkillsAccordion items={skills} defaultOpen={0} />
        </Layout>
      </WideContainer>
      <EdgeLine seed={23} />
    </SkillsScene>
  );
}
