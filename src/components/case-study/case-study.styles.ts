"use client";

import styled from "@emotion/styled";
import type { GalleryCell } from "./gallery-layout";
import Link from "next/link";

/**
 * Página de detalhe do projeto, fiel à referência (Portfoliofy · Ember,
 * estudo de caso), medida numa tela de 1440px: margens de 80px, título de
 * 96px, coluna da esquerda de 400px (capa 4:3 + ficha) a 80px do texto,
 * linha de problema/solução/resultado em 3 colunas, galeria e chamada final.
 * Nas cores e fontes do site, tudo reto (sem cantos arredondados).
 */

const dim = "color-mix(in srgb, var(--color-label) 60%, transparent)";
const hairline = "1px solid color-mix(in srgb, var(--color-label) 14%, transparent)";

/** Rótulo pequeno em maiúsculas e espaçado (CLIENTE, PROBLEMA…). */
const eyebrow = {
  fontSize: "0.75rem",
  lineHeight: 1.33,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: dim,
} as const;

export const Shell = styled.div({
  display: "flex",
  flexDirection: "column",
});

export const Frame = styled.div({
  width: "100%",
  maxWidth: "90rem",
  marginInline: "auto",
  paddingInline: "clamp(1.25rem, 5.55vw, 5rem)",
});

/* ───────────── Topo ───────────── */

export const Hero = styled.section({
  position: "relative",
  isolation: "isolate",
  overflow: "clip",
  paddingTop: "clamp(5rem, 7.8vw, 7rem)",
  paddingBottom: "clamp(4rem, 5.3vw, 5rem)",
});

export const TitleRow = styled.div(({ theme }) => ({
  display: "flex",
  // "Voltar" na linha de base do título, como na referência.
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: theme.space[6],
}));

export const Title = styled.h1(({ theme }) => ({
  fontFamily: theme.fonts.sans,
  fontSize: "clamp(3rem, 1.5rem + 5vw, 6rem)",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 0.95,
  letterSpacing: "-0.04em",
  color: theme.colors.label,
}));

export const Back = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.space[2],
  minHeight: 44,
  flexShrink: 0,
  fontSize: "0.875rem",
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: theme.colors.label,
  "& > span": { transition: `transform ${theme.motion.duration.base} ${theme.motion.easing.out}` },
  "&:hover > span": { transform: "translateX(-4px)" },
}));

export const Columns = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.space[12],
  marginTop: "clamp(2.5rem, 4.7vw, 4.25rem)",
  [theme.mq.lg]: {
    gridTemplateColumns: "minmax(0, 25rem) minmax(0, 1fr)",
    columnGap: "clamp(3rem, 5.55vw, 5rem)",
  },
}));

export const Aside = styled.div({ minWidth: 0 });

/** Capa 4:3 (a mesma mídia do card, que voa até aqui na transição). */
export const Cover = styled.div(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  aspectRatio: "4 / 3",
  background: theme.colors.gray6,
}));

/** Marcas "+" nos cantos da capa, como na referência. */
export const Corner = styled.span(({ theme }) => ({
  position: "absolute",
  zIndex: 1,
  fontSize: 18,
  lineHeight: 1,
  color: `color-mix(in srgb, ${theme.colors.label} 80%, transparent)`,
  pointerEvents: "none",
  "&[data-corner='tl']": { top: 12, left: 12 },
  "&[data-corner='tr']": { top: 12, right: 12 },
  "&[data-corner='bl']": { bottom: 12, left: 12 },
  "&[data-corner='br']": { bottom: 12, right: 12 },
}));

export const Facts = styled.dl({
  margin: "1rem 0 0",
});

export const Fact = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: theme.space[4],
  paddingBlock: "1rem",
  borderBottom: hairline,
  "& dt": { ...eyebrow, fontSize: "0.625rem" },
  "& dd": {
    margin: 0,
    fontSize: "0.875rem",
    fontWeight: theme.fontWeights.regular,
    textAlign: "right",
    color: theme.colors.label,
  },
  "& dd a": { textDecoration: "underline", textUnderlineOffset: 3 },
}));

export const Main = styled.div({ minWidth: 0 });

export const Eyebrow = styled.p({
  ...eyebrow,
  display: "flex",
  flexWrap: "wrap",
  gap: "1rem",
});

export const Lead = styled.p(({ theme }) => ({
  maxWidth: "48rem",
  marginTop: theme.space[6],
  fontSize: "clamp(1.625rem, 1.2rem + 1.2vw, 2.25rem)",
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.28,
  letterSpacing: "-0.025em",
  color: theme.colors.label,
}));

export const Story = styled.p(({ theme }) => ({
  maxWidth: "42rem",
  marginTop: "1.75rem",
  fontSize: "1rem",
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.625,
  color: dim,
  "& em": {
    fontFamily: theme.fonts.serif,
    fontSize: "1.1em",
    letterSpacing: "-0.01em",
    color: theme.colors.label,
  },
}));

export const Outcomes = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.space[8],
  marginTop: theme.space[12],
  paddingTop: theme.space[8],
  borderTop: hairline,
  [theme.mq.md]: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
}));

export const Outcome = styled.div(({ theme }) => ({
  "& h2": { ...eyebrow, fontWeight: theme.fontWeights.regular },
  "& p": {
    marginTop: theme.space[3],
    fontSize: "0.875rem",
    fontWeight: theme.fontWeights.light,
    lineHeight: 1.625,
    color: `color-mix(in srgb, ${theme.colors.label} 90%, transparent)`,
  },
}));

/* ───────────── Módulos em destaque ───────────── */

export const ModuleList = styled.ol(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  columnGap: theme.space[8],
  marginTop: theme.space[10],
  padding: 0,
  listStyle: "none",
  counterReset: "modulo",
  [theme.mq.md]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
  [theme.mq.lg]: { gridTemplateColumns: "repeat(3, minmax(0, 1fr))" },
}));

/** Um módulo: número, nome e uma linha do que ele faz. */
export const ModuleItem = styled.li(({ theme }) => ({
  counterIncrement: "modulo",
  paddingBlock: theme.space[6],
  borderTop: hairline,
  "&::before": {
    ...eyebrow,
    content: 'counter(modulo, decimal-leading-zero)',
    display: "block",
    fontFamily: theme.fonts.mono,
    letterSpacing: "0.08em",
  },
  "& h3": {
    marginTop: theme.space[3],
    fontSize: "1.125rem",
    fontWeight: theme.fontWeights.regular,
    lineHeight: 1.3,
    letterSpacing: "-0.02em",
    color: theme.colors.label,
  },
  "& p": {
    marginTop: theme.space[2],
    fontSize: "0.875rem",
    fontWeight: theme.fontWeights.light,
    lineHeight: 1.6,
    color: `color-mix(in srgb, ${theme.colors.label} 80%, transparent)`,
  },
}));

/* ───────────── Galeria ───────────── */

export const Section = styled.section(({ theme }) => ({
  paddingBlock: `${theme.space[24]} 0`,
}));

export const SectionTitle = styled.h2(({ theme }) => ({
  fontSize: "clamp(1.75rem, 1.4rem + 1vw, 2.25rem)",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.1,
  letterSpacing: "-0.03em",
  color: theme.colors.label,
}));

/**
 * Galeria editorial em 12 colunas, repetindo a cada 6 imagens:
 * largo (16:9) · par de retratos (4:5) · faixa (2:1) · dupla 7 + 5 (4:3 e a
 * mesma altura). No celular, uma coluna, cada célula com a sua proporção.
 */
export const Gallery = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.space[6],
  marginTop: theme.space[10],
  [theme.mq.md]: { gridTemplateColumns: "repeat(12, minmax(0, 1fr))" },
}));

const CELLS: Record<GalleryCell, { span: number; ratio: string; mobile: string }> = {
  largo: { span: 12, ratio: "16 / 9", mobile: "4 / 3" },
  retrato: { span: 6, ratio: "4 / 5", mobile: "4 / 5" },
  faixa: { span: 12, ratio: "2 / 1", mobile: "16 / 9" },
  "dupla-a": { span: 7, ratio: "4 / 3", mobile: "4 / 3" },
  // Acompanha a altura da vizinha (dupla-a); no celular, quadrada.
  "dupla-b": { span: 5, ratio: "auto", mobile: "1 / 1" },
};

/** Célula da galeria; a rolagem "abre" o recorte e assenta o zoom. */
export const Shot = styled("figure", {
  shouldForwardProp: (prop) => prop !== "cell",
})<{ cell: GalleryCell }>(({ theme, cell }) => ({
  position: "relative",
  overflow: "hidden",
  aspectRatio: CELLS[cell].mobile,
  margin: 0,
  background: theme.colors.gray6,
  "& > div": { position: "absolute", inset: 0 },
  "& img": { objectFit: "cover" },
  [theme.mq.md]: { gridColumn: `span ${CELLS[cell].span}`, aspectRatio: CELLS[cell].ratio },
}));


/* ───────────── Chamada ───────────── */

export const Cta = styled.section(({ theme }) => ({
  marginTop: theme.space[24],
  paddingBlock: theme.space[24],
  borderTop: hairline,
  borderBottom: hairline,
}));

export const CtaInner = styled.div(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: theme.space[10],
  [theme.mq.md]: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
}));

export const CtaTitle = styled.h2(({ theme }) => ({
  maxWidth: "32rem",
  fontSize: "clamp(2.25rem, 1.8rem + 1.3vw, 3rem)",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.1,
  letterSpacing: "-0.035em",
  color: theme.colors.label,
  "& em": {
    fontFamily: theme.fonts.serif,
    fontSize: "1.08em",
    letterSpacing: "-0.02em",
  },
}));

export const CtaText = styled.p(({ theme }) => ({
  maxWidth: "32rem",
  marginTop: theme.space[4],
  fontSize: "0.875rem",
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.625,
  color: dim,
}));

/* ───────────── Mais projetos ───────────── */

export const More = styled.section(({ theme }) => ({
  paddingBlock: `${theme.space[24]} ${theme.space[32]}`,
}));

export const MoreTitle = styled.h2(({ theme }) => ({
  fontSize: "1.5rem",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.33,
  letterSpacing: "-0.025em",
  color: theme.colors.label,
}));

export const MoreGrid = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: theme.space[8],
  marginTop: theme.space[8],
  [theme.mq.md]: { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
}));

export const MoreLink = styled(Link)(({ theme }) => ({
  display: "block",
  color: "inherit",
  "&:hover p:first-of-type": { color: `var(--project-accent, ${theme.colors.azure})` },
}));

export const MoreMedia = styled.div(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  aspectRatio: "4 / 3",
  background: theme.colors.gray6,
}));

export const MoreRow = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: theme.space[4],
  marginTop: theme.space[4],
  "& p:first-of-type": {
    fontSize: "1.25rem",
    fontWeight: theme.fontWeights.regular,
    letterSpacing: "-0.025em",
    color: theme.colors.label,
    transition: `color ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
  },
  "& p:last-of-type": {
    fontSize: "0.75rem",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: dim,
    whiteSpace: "nowrap",
  },
}));
