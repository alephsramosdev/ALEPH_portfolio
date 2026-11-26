import { UserIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { Accent } from "@/components/ui/accent";
import { FigmaCursor } from "@/components/ui/figma/cursor";
import { ScribbleTitle } from "@/components/ui/scribble-title";
import { SplitWords } from "@/components/ui/split-letters";
import { EdgeLine } from "@/components/ui/edge-line";
import { NoWrap } from "@/components/ui/no-wrap";
import { siteConfig } from "@/config/site";
import { ClaudeLogo, FigmaLogo, PythonLogo, ReactLogo } from "./about-icons";
import { AboutScene } from "./about-scene";
import { Asterisk, PhotoPill, Sparkle, SplitPill } from "./about-shapes";
import {
  Center,
  Drift,
  Layout,
  Paragraph,
  Photo,
  PhotoPlaceholder,
  Side,
  Topic,
  TopicLoop,
  Topics,
} from "./about.styles";

const topics: { label: string; icon: ReactNode }[] = [
  { label: "Front-end", icon: <ReactLogo /> },
  { label: "Back-end", icon: <PythonLogo /> },
  { label: "UI Design", icon: <FigmaLogo /> },
  { label: "IA & Automação", icon: <ClaudeLogo /> },
];

/**
 * Laços à mão em volta dos tópicos (dois desenhos, alternados, para não
 * parecerem carimbados). Começam e terminam em pontos diferentes, como quem
 * contorna uma palavra com caneta.
 */
const loopPaths = [
  "M118 4.5C160 4 196 11 197 29C198 48 156 56 101 56C48 56 4 49 3 30C2 12 42 4 92 4.6C128 5 160 9 180 15",
  "M84 5.5C128 3 190 8 196 27C201 46 160 55 104 55.5C50 56 6 50 3.5 31C1 13 36 6 72 5.5C96 5.2 120 6 140 8",
];

type PhotoFrameProps = {
  area: "personal" | "corporate";
  /** Parallax: 1 sobe com a rolagem; negativo desce (e gira ao contrário). */
  depth: number;
  src: string;
  alt: string;
  placeholder: string;
  children?: ReactNode;
};

function PhotoFrame({ area, depth, src, alt, placeholder, children }: PhotoFrameProps) {
  return (
    <Side area={area}>
      <Drift data-parallax={depth}>
        <Photo data-photo="">
          {src ? (
            <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 288px, 45vw" />
          ) : (
            <PhotoPlaceholder>
              <UserIcon size={28} weight="light" aria-hidden />
              {placeholder}
            </PhotoPlaceholder>
          )}
        </Photo>
        {children}
      </Drift>
    </Side>
  );
}

export function About() {
  const { name, avatar, photos } = siteConfig.author;

  return (
    <AboutScene>
      <Container>
        <Layout>
          <Center>
            <ScribbleTitle id="sobre-titulo">sobre mim</ScribbleTitle>

            {/* Formas no meio do texto no lugar dos emojis, como na referência. */}
            <Paragraph data-anim="paragraph">
              <SplitWords>
                Sou <PhotoPill src={avatar || undefined} /> desenvolvedor e fico
                animado demais em transformar coisas complicadas em algo{" "}
                <NoWrap>
                  <Accent tone="yolk">simples</Accent>. <Sparkle />
                </NoWrap>{" "}
                Cuido dos pequenos{" "}
                <NoWrap>
                  <Accent tone="azure">detalhes</Accent>,
                </NoWrap>{" "}
                <SplitPill /> dos casos que todo mundo esquece, e de entregar
                sistemas que deixam o dia de alguém mais{" "}
                <NoWrap>
                  <Accent tone="azure">fácil</Accent>. <Asterisk />
                </NoWrap>
              </SplitWords>
            </Paragraph>

            <Topics data-anim="topics">
              {topics.map((topic, index) => (
                <Topic key={topic.label} data-topic="">
                  {topic.icon}
                  {topic.label}
                  <TopicLoop viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden>
                    <path data-loop="" pathLength={1} d={loopPaths[index % loopPaths.length]} />
                  </TopicLoop>
                </Topic>
              ))}
            </Topics>
          </Center>

          <PhotoFrame
            area="personal"
            depth={1}
            src={photos.personal}
            alt={`Foto de ${name}`}
            placeholder="sua foto"
          >
            <FigmaCursor
              name="você"
              tone="azure"
              variant="float"
              style={{ right: -14, bottom: -30 }}
            />
          </PhotoFrame>

          <PhotoFrame
            area="corporate"
            depth={-0.7}
            src={photos.corporate}
            alt={`Foto corporativa de ${name}`}
            placeholder="foto corporativa em breve"
          />
        </Layout>
      </Container>
      <EdgeLine seed={7} />
    </AboutScene>
  );
}
