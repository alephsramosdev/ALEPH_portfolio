"use client";

import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import Image from "next/image";
import { FigmaSelection } from "@/components/ui/figma/selection";
import type { ProjectTone } from "@/config/projects";
import { ProjectLink, ProjectMorph } from "@/components/sections/projects/project-morph";
import { ProjectPoster } from "@/components/sections/projects/project-poster";
import { brandTones } from "@/styles/tokens/colors";

/**
 * Roda de cards girando atrás da hero. Os cards seguem em trio: um projeto
 * (só a tela mobile), um card cru com um certificado e um número
 * (certificações, cursos, anos de experiência).
 *
 * Roda de cards girando atrás da hero, como na referência (Frameblox day09):
 * 15 cards em retrato num círculo de raio `--r` (≈47vw), centro no pé da
 * hero, cada card acompanhando a curva. Uma volta por minuto, no sentido
 * horário. As medidas dos cards são proporcionais ao raio (210×250 em 682).
 */

export type WheelCard = {
  id: string;
  title: string;
  category: string;
  tone: ProjectTone;
  /** Pôster ou foto do projeto; sem ela, o card fica na cor do projeto. */
  image?: string;
};

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

/**
 * Área da roda (a hero inteira). As pontas da roda somem no fundo: embaixo,
 * onde os cards descem para fora da tela, e nas laterais, onde entram e saem
 * no celular. É uma camada parada por cima da roda, na cor do fundo (o grão
 * global cobre as duas), em vez de máscara: com máscara o navegador
 * recompunha a roda inteira a cada quadro do giro.
 */
const Viewport = styled.div(({ theme }) => ({
  position: "absolute",
  inset: 0,
  zIndex: 0,
  pointerEvents: "none",
  "&::after": {
    content: '""',
    position: "absolute",
    // Passa um pouco da borda: a roda (camada própria na GPU) e esta camada
    // arredondam a borda fracionária da seção de jeitos diferentes, e sem
    // essa folga vazava 1px de card no pé da hero. A seção corta o excesso.
    inset: "-4px",
    background: `linear-gradient(to bottom, transparent 48%, ${theme.colors.background} 94%)`,
    // Laterais esfumadas só em telas largas; no celular a roda vai até a borda.
    [theme.mq.md]: {
      background: [
        `linear-gradient(to bottom, transparent 48%, ${theme.colors.background} 94%)`,
        `linear-gradient(to right, ${theme.colors.background}, transparent 9%, transparent 91%, ${theme.colors.background})`,
      ].join(", "),
    },
  },
}));

/**
 * Centro da roda, abaixo do pé da hero (`--wheel-drop`): afasta o card do
 * topo da página. É ele que a intro gira; a rotação contínua fica no Spinner.
 */
const Rotor = styled.div({
  position: "absolute",
  left: "50%",
  top: "calc(100% + var(--wheel-drop))",
  width: 0,
  height: 0,
});

/** Gira a roda inteira (uma só animação, barata na GPU), sem parar. */
const Spinner = styled.div(({ theme }) => ({
  position: "absolute",
  width: 0,
  height: 0,
  animation: `${spin} 60s linear infinite`,
  willChange: "transform",
  [theme.mq.reducedMotion]: { animation: "none" },
}));

/** Cada card é um link para o projeto (a área da roda não recebe clique). */
const Card = styled.div({
  position: "absolute",
  width: "var(--card-w)",
  height: "var(--card-h)",
  left: "calc(var(--card-w) / -2)",
  top: "calc(var(--card-h) / -2)",
  pointerEvents: "auto",
});

const CardLink = styled(ProjectLink)(({ theme }) => ({
  display: "block",
  width: "100%",
  height: "100%",
  "& [data-face]": {
    transition: `transform ${theme.motion.duration.slow} ${theme.motion.easing.out}`,
  },
  [theme.mq.hover]: { "&:hover [data-face]": { transform: "scale(1.04)" } },
}));

/**
 * Card reto: o pôster do projeto (o mesmo da capa do detalhe, para virar
 * ela na transição) ou a foto dele, sobre a cor da marca.
 */
const Face = styled("div", {
  shouldForwardProp: (prop) => prop !== "tone",
})<{ tone: ProjectTone }>(({ tone }) => ({
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  background: brandTones[tone].fill,
  "& img": { objectFit: "cover" },
}));

/** Um card por projeto, em volta do círculo. */
const COUNT = 16;

export function HeroWheel({ cards }: { cards: WheelCard[] }) {
  if (cards.length === 0) return null;

  return (
    <Viewport aria-hidden data-anim="wheel">
      <Rotor data-anim="rotor">
        <Spinner>
          {Array.from({ length: COUNT }, (_, index) => {
            const card = cards[index % cards.length];
            const angle = (360 / COUNT) * index;
            // Só o card clicado recebe o nome da transição (o projeto pode se repetir na roda).
            const face = (
              <ProjectMorph slug={card.id} origin={`wheel-${index}`}>
                <Face tone={card.tone} data-face="">
                  {card.image ? (
                    <Image src={card.image} alt="" fill sizes="(min-width: 768px) 240px, 140px" />
                  ) : (
                    <ProjectPoster project={card} />
                  )}
                </Face>
              </ProjectMorph>
            );

            return (
              <Card key={`${card.id}-${index}`} style={{ transform: `rotate(${angle}deg) translateY(calc(-1 * var(--r)))` }}>
                {/* Abre o projeto com a mídia voando até a capa. A roda é
                    decorativa para leitores de tela (os mesmos projetos
                    estão na lista), por isso fica fora do Tab. */}
                <CardLink slug={card.id} origin={`wheel-${index}`} tabIndex={-1}>
                  {/* Um card gira selecionado, como uma camada no Figma. */}
                  {index === 0 ? <FigmaSelection fill>{face}</FigmaSelection> : face}
                </CardLink>
              </Card>
            );
          })}
        </Spinner>
      </Rotor>
    </Viewport>
  );
}
