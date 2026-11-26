"use client";

import styled from "@emotion/styled";

export const SkillsSection = styled.section(({ theme }) => ({
  // A linha de ponta a ponta (EdgeLine) fica atrás do conteúdo, dentro da seção.
  position: "relative",
  isolation: "isolate",
  overflowX: "clip",
  paddingBlock: `${theme.space[16]} ${theme.space[32]}`,
  scrollMarginTop: theme.space[8],
}));

/** Desktop: texto à esquerda e lista à direita. Celular: um embaixo do outro. */
export const Layout = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  rowGap: theme.space[16],
  alignItems: "start",
  [theme.mq.lg]: {
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
    columnGap: "clamp(3rem, 8vw, 9rem)",
  },
}));

export const Intro = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
});

/** Área do título da seção (padrão do site). */
export const Header = styled.div(({ theme }) => ({
  marginBottom: theme.space[8],
}));

export const Statement = styled.p(({ theme }) => ({
  maxWidth: "15em",
  fontFamily: theme.fonts.serif,
  fontSize: "clamp(2rem, 1.3rem + 2.2vw, 3.5rem)",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.02,
  letterSpacing: "-0.025em",
  color: theme.colors.label,
}));

export const Actions = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.space[6],
  marginTop: theme.space[12],
}));
