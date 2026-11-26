"use client";

import styled from "@emotion/styled";
import type { Project, ProjectTone } from "@/config/projects";
import { brandTones } from "@/styles/tokens/colors";
import { MorphPart } from "./project-morph";

/**
 * Pôster do projeto enquanto ele não tem mídia: placa na cor da marca com a
 * categoria em cima e o título embaixo. É o mesmo desenho na roda da hero,
 * na lista e na capa do detalhe, então na transição o card só cresce e vira
 * a capa, sem trocar de desenho.
 *
 * Os textos são medidos na largura do pôster (cqw): quebram as linhas nos
 * mesmos pontos em qualquer tamanho, e por isso voam como uma peça só.
 */

const Plate = styled("div", {
  shouldForwardProp: (prop) => prop !== "tone",
})<{ tone: ProjectTone }>(({ theme, tone }) => ({
  position: "absolute",
  inset: 0,
  containerType: "inline-size",
  background: brandTones[tone].fill,
  color: brandTones[tone].text,
  // O branco quase some no fundo creme: um fio marca a borda.
  boxShadow:
    tone === "white" ? `inset 0 0 0 1px color-mix(in srgb, ${theme.colors.label} 12%, transparent)` : undefined,
}));

const Category = styled.span(({ theme }) => ({
  position: "absolute",
  top: "7cqw",
  left: "8cqw",
  fontFamily: theme.fonts.sans,
  // Não quebra linha, então pode ter piso e teto sem mudar o voo.
  fontSize: "clamp(0.5625rem, 4.2cqw, 0.8125rem)",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.2,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  whiteSpace: "nowrap",
  opacity: 0.85,
}));

const Title = styled.span(({ theme }) => ({
  position: "absolute",
  left: "8cqw",
  right: "8cqw",
  bottom: "7cqw",
  fontFamily: theme.fonts.serif,
  fontStyle: "italic",
  fontSize: "10.5cqw",
  lineHeight: 1.05,
  letterSpacing: "-0.01em",
}));

export function ProjectPoster({ project }: { project: Pick<Project, "title" | "category" | "tone"> }) {
  return (
    <Plate tone={project.tone} data-poster="">
      <MorphPart part="categoria">
        <Category>{project.category}</Category>
      </MorphPart>
      <MorphPart part="titulo">
        <Title>{project.title}</Title>
      </MorphPart>
    </Plate>
  );
}
