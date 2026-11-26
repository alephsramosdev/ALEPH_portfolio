"use client";

import styled from "@emotion/styled";

export const AboutSection = styled.section(({ theme }) => ({
  position: "relative",
  // A linha de ponta a ponta (EdgeLine) fica atrás do conteúdo, dentro da seção.
  isolation: "isolate",
  paddingBlock: `${theme.space[16]} ${theme.space[32]}`,
  // O cursor que flutua perto da foto não pode criar rolagem lateral.
  overflowX: "clip",
  scrollMarginTop: theme.space[8],
}));

/**
 * Desktop: três colunas (foto · texto · foto corporativa), com a foto da
 * esquerda presa ao topo e a da direita ao pé do texto: uma mais acima, a
 * outra mais abaixo. Celular e tablet: texto em cima e as fotos lado a lado,
 * a da direita descida.
 */
export const Layout = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
  gridTemplateAreas: `"center center" "personal corporate"`,
  alignItems: "start",
  columnGap: theme.space[4],
  rowGap: theme.space[16],
  [theme.mq.lg]: {
    gridTemplateColumns: "1fr minmax(0, 40rem) 1fr",
    gridTemplateAreas: `"personal center corporate"`,
    columnGap: theme.space[10],
  },
}));

export const Center = styled.div(({ theme }) => ({
  gridArea: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.space[10],
  textAlign: "center",
}));

export const Paragraph = styled.p(({ theme }) => ({
  fontFamily: theme.fonts.serif,
  fontSize: "clamp(1.5rem, 1.05rem + 1.4vw, 2.25rem)",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.32,
  letterSpacing: "-0.01em",
  maxWidth: "19em",
  textWrap: "pretty",
  color: theme.colors.label,
}));

/* ───────────── Tópicos ───────────── */

/** Tópicos soltos, como etiquetas desenhadas num caderno. */
export const Topics = styled.ul(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: `${theme.space[4]} ${theme.space[5]}`,
  // Medida que quebra em 2 + 2.
  maxWidth: "25rem",
  margin: 0,
  padding: 0,
  listStyle: "none",
}));

/**
 * Um tópico: ícone desenhado + nome, dentro de um contorno feito à mão. Cada
 * um vem levemente inclinado e desalinhado (fica fluido, não em grade); no
 * hover, endireita.
 */
export const Topic = styled.li(({ theme }) => ({
  "--tilt": "0deg",
  "--lift": "0px",
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  gap: theme.space[2],
  padding: "0.65rem 1.35rem 0.65rem 1rem",
  ...theme.text.body,
  color: theme.colors.label,
  whiteSpace: "nowrap",
  transform: "translateY(var(--lift)) rotate(var(--tilt))",
  transition: `transform ${theme.motion.duration.slow} ${theme.motion.easing.out}`,
  "&:nth-of-type(1)": { "--tilt": "-2.5deg", "--lift": "2px" },
  "&:nth-of-type(2)": { "--tilt": "1.8deg", "--lift": "-4px" },
  "&:nth-of-type(3)": { "--tilt": "1.2deg", "--lift": "3px" },
  "&:nth-of-type(4)": { "--tilt": "-1.6deg", "--lift": "-2px" },
  "& [data-icon]": {
    flex: "none",
    transition: `transform ${theme.motion.duration.slow} ${theme.motion.easing.out}`,
  },
  [theme.mq.hover]: {
    "&:hover": { transform: "translateY(calc(var(--lift) - 3px)) rotate(0deg)" },
    "&:hover [data-icon]": { transform: "rotate(-10deg) scale(1.1)" },
  },
}));

/** Contorno à mão em volta do tópico: um laço que passa do ponto de partida. */
export const TopicLoop = styled.svg(({ theme }) => ({
  position: "absolute",
  inset: "-5px -7px",
  width: "calc(100% + 14px)",
  height: "calc(100% + 10px)",
  overflow: "visible",
  pointerEvents: "none",
  "& path": {
    fill: "none",
    stroke: theme.colors.label,
    strokeWidth: 1.6,
    strokeLinecap: "round",
    vectorEffect: "non-scaling-stroke",
  },
}));

/* ───────────── Fotos ───────────── */

/** Coluna de uma foto: a pessoal sobe, a corporativa desce. */
export const Side = styled("figure", {
  shouldForwardProp: (prop) => prop !== "area",
})<{ area: "personal" | "corporate" }>(({ theme, area }) => ({
  gridArea: area,
  position: "relative",
  justifySelf: "center",
  width: "100%",
  minWidth: 0,
  maxWidth: 288,
  margin: 0,
  // Celular/tablet: a da direita começa mais baixo.
  marginTop: area === "corporate" ? theme.space[16] : 0,
  [theme.mq.lg]: {
    marginTop: 0,
    alignSelf: area === "personal" ? "start" : "end",
  },
}));

/** Camada que a rolagem move (parallax); a foto e o cursor vão juntos. */
export const Drift = styled.div({
  position: "relative",
  willChange: "transform",
});

/** Moldura da foto: retrato 4:5, reta e sem sombra. */
export const Photo = styled.div(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  aspectRatio: "4 / 5",
  background: theme.colors.butter,
  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "50% 20%",
  },
}));

/** Espaço reservado enquanto a foto corporativa não chega. */
export const PhotoPlaceholder = styled.div(({ theme }) => ({
  position: "absolute",
  inset: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.space[2],
  ...theme.text.footnote,
  color: theme.colors.secondaryLabel,
  textAlign: "center",
  padding: theme.space[4],
  background: `repeating-linear-gradient(135deg, ${theme.colors.butter} 0 12px, ${theme.colors.background} 12px 24px)`,
}));
