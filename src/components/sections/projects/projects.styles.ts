"use client";

import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { ProjectLink } from "./project-morph";
import type { ProjectTone } from "@/config/projects";
import { brandTones } from "@/styles/tokens/colors";

/**
 * Distribuição da referência (medida numa tela de 1440px): margens de 64px,
 * duas colunas de mídia 4:3 com 64px de vão, coluna da direita 160px mais
 * baixa e 96px entre um projeto e o próximo. Tudo escala com a tela. Tudo
 * reto: nenhum canto arredondado na seção.
 */
const OFFSET = "clamp(4rem, 11.1vw, 10rem)";

export const ProjectsSection = styled.section(({ theme }) => ({
  // A linha de ponta a ponta (EdgeLine) fica atrás do conteúdo, dentro da seção.
  position: "relative",
  isolation: "isolate",
  overflowX: "clip",
  paddingBlock: `${theme.space[16]} ${theme.space[32]}`,
  scrollMarginTop: theme.space[8],
}));

export const Grid = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  rowGap: theme.space[16],
  [theme.mq.md]: {
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
    columnGap: "clamp(1.5rem, 4.45vw, 4rem)",
    rowGap: theme.space[24],
    // A coluna da direita desce sem mudar a altura das linhas.
    paddingBottom: OFFSET,
    // Calculado pelos cards visíveis (o filtro esconde alguns), não pela posição no HTML.
    "& > [data-col='right']": { transform: `translateY(${OFFSET})` },
  },
}));

/** Linha de cima: o desenho "projetos" à esquerda e o filtro à direita. No celular, empilhada. */
export const Toolbar = styled.div(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.space[8],
  marginBottom: theme.space[16],
  [theme.mq.sm]: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
}));

/** Casca de cada projeto na grade (a animação de rolagem usa como gatilho). */
export const Slot = styled.div({
  minWidth: 0,
  "&[hidden]": { display: "none" },
});

export const Card = styled.article(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
  // Ao voltar do detalhe (/#projeto-<slug>), o card para um pouco abaixo do topo.
  scrollMarginTop: "14vh",
  "& a:focus-visible": {
    outline: `2px solid ${theme.colors.focusRing}`,
    outlineOffset: 6,
  },
}));

/** O card inteiro é o link para o detalhe (e marca a origem da transição). */
export const CardLink = styled(ProjectLink)({
  display: "flex",
  flexDirection: "column",
  color: "inherit",
});

export const MediaFrame = styled.div(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  aspectRatio: "4 / 3",
  background: theme.colors.gray6,
}));

/** Camada interna da mídia (a entrada na rolagem anima ela). */
export const MediaInner = styled.div({
  position: "absolute",
  inset: 0,
});

/** Espaço reservado colorido enquanto o projeto não tem mídia. */
export const MediaPlaceholder = styled("div", {
  shouldForwardProp: (prop) => prop !== "tone",
})<{ tone: ProjectTone }>(({ theme, tone }) => {
  // Branco não aparece sobre o creme: listras e ícone ficam em preto.
  const color = tone === "white" ? theme.colors.ink : brandTones[tone].fill;
  const tint = `color-mix(in srgb, ${color} 14%, ${theme.colors.background})`;

  return {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space[2],
    ...theme.text.footnote,
    color: theme.colors.secondaryLabel,
    background: `repeating-linear-gradient(135deg, ${tint} 0 14px, ${theme.colors.background} 14px 28px)`,
    "& svg": { color },
  };
});

export const TitleRow = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: theme.space[4],
  marginTop: theme.space[4],
}));

export const Title = styled.h3(({ theme }) => ({
  fontFamily: theme.fonts.serif,
  fontSize: "clamp(1.5rem, 1.25rem + 0.7vw, 1.875rem)",
  fontStyle: "italic",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.1,
  letterSpacing: "-0.02em",
  color: theme.colors.label,
  transition: `color ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
  // No hover, a cor predominante do projeto (--project-accent no card); sem ela, o azul.
  [theme.mq.hover]: { [`${Card}:hover &`]: { color: `var(--project-accent, ${theme.colors.azure})` } },
}));

const small = {
  fontSize: "0.75rem",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
} as const;

export const Category = styled.span(({ theme }) => ({
  ...small,
  fontWeight: theme.fontWeights.light,
  color: theme.colors.secondaryLabel,
  whiteSpace: "nowrap",
}));

export const Description = styled.p(({ theme }) => ({
  marginTop: theme.space[2],
  maxWidth: "36rem",
  fontSize: "0.875rem",
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.625,
  color: theme.colors.secondaryLabel,
}));

export const Meta = styled.p(({ theme }) => ({
  ...small,
  marginTop: theme.space[3],
  fontWeight: theme.fontWeights.light,
  color: theme.colors.tertiaryLabel,
}));

/* ───────────── Carregar todos ───────────── */

const bob = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(3px); }
`;

export const LoadMoreRow = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  marginTop: theme.space[16],
}));

/**
 * Botão discreto: texto mono pequeno, a quantidade num quadradinho e uma
 * seta que balança. No hover, um traço à mão é desenhado embaixo.
 */
export const LoadMore = styled.button(({ theme }) => ({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  gap: theme.space[3],
  padding: `${theme.space[3]} ${theme.space[2]}`,
  border: 0,
  background: "none",
  cursor: "pointer",
  fontFamily: theme.fonts.mono,
  fontSize: "0.75rem",
  fontWeight: theme.fontWeights.light,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: theme.colors.label,
  "& > svg[data-arrow]": {
    animation: `${bob} 1.8s ${theme.motion.easing.standard} infinite`,
  },
  "& [data-underline] path": {
    strokeDasharray: 1,
    strokeDashoffset: 1,
    transition: `stroke-dashoffset 0.6s ${theme.motion.easing.out}`,
  },
  "&:hover [data-underline] path, &:focus-visible [data-underline] path": {
    strokeDashoffset: 0,
  },
  [theme.mq.reducedMotion]: { "& > svg[data-arrow]": { animation: "none" } },
}));

export const Count = styled.span(({ theme }) => ({
  display: "inline-grid",
  placeItems: "center",
  minWidth: "1.75rem",
  height: "1.75rem",
  paddingInline: theme.space[1],
  border: `1px solid ${theme.colors.label}`,
  fontVariantNumeric: "tabular-nums",
  letterSpacing: 0,
  transition: `background ${theme.motion.duration.base} ${theme.motion.easing.standard}, color ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
  [`${LoadMore}:hover &`]: {
    background: theme.colors.yolk,
  },
}));

export const Underline = styled.svg(({ theme }) => ({
  position: "absolute",
  left: theme.space[2],
  right: theme.space[2],
  bottom: -2,
  width: `calc(100% - ${theme.space[4]})`,
  height: 8,
  overflow: "visible",
  pointerEvents: "none",
  "& path": {
    fill: "none",
    stroke: theme.colors.azure,
    strokeWidth: 2,
    strokeLinecap: "round",
    vectorEffect: "non-scaling-stroke",
  },
}));
