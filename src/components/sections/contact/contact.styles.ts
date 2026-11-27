"use client";

import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
/**
 * Medidas da referência (tela de 1440px): 40px em cima e 12px nas laterais;
 * cartão com respiro interno de 112px × 80px. Sem o fundo escuro da
 * referência: o cartão azul-claro fica direto sobre o creme da página, reto
 * (a rolagem o transforma de pílula em cartão, ver ContactScene).
 */
export const ContactSection = styled.section(({ theme }) => ({
  padding: "40px 12px 12px",
  scrollMarginTop: theme.space[4],
}));

export const Card = styled.div(({ theme }) => ({
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  gap: theme.space[16],
  minHeight: "min(666px, 90svh)",
  padding: "clamp(2rem, 7.8vw, 7rem) clamp(2rem, 5.55vw, 5rem)",
  color: theme.colors.label,
}));

/**
 * Fundo do cartão numa camada própria, atrás do conteúdo: a animação dos
 * cantos (pílula → reto) repinta só esta cor chapada, não o texto.
 */
export const CardSurface = styled.div(({ theme }) => ({
  position: "absolute",
  inset: 0,
  zIndex: -1,
  background: theme.colors.white,
}));

/** Linha de cima: título enorme à esquerda, texto curto à direita. */
export const Top = styled.div(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.space[8],
  [theme.mq.lg]: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
}));

export const Title = styled.h2(({ theme }) => ({
  fontFamily: theme.fonts.sans,
  fontSize: "clamp(3.75rem, 8.9vw, 8rem)",
  fontWeight: theme.fontWeights.bold,
  lineHeight: 0.9,
  letterSpacing: "-0.05em",
}));

/**
 * Caixa de seleção do Figma que a rolagem arrasta sobre "Contato": por dentro
 * ela inverte as cores (branco em `difference`: o fundo vira preto e o texto,
 * branco); por fora, o contorno azul, as alças e a medida, como no editor.
 *
 * Tudo anda por transform, a partir de `--p` (0 → 1) que o ContactScene
 * muda com a rolagem: o que está à direita fica num trilho que desliza
 * `(p - 1) × 100%` da largura da caixa, o resto estica em `scaleX(p)`.
 */
export const TitleWrap = styled.div({
  position: "relative",
  alignSelf: "flex-start",
  "--p": "1",
});

export const Selection = styled.div({
  position: "absolute",
  left: "44%",
  top: "-12%",
  width: "64%",
  height: "128%",
  pointerEvents: "none",
});

export const Invert = styled.span(({ theme }) => ({
  position: "absolute",
  inset: 0,
  background: theme.colors.white,
  mixBlendMode: "difference",
  transformOrigin: "left center",
  transform: "scaleX(var(--p))",
}));

/** Linhas de cima e de baixo do contorno (esticam com a caixa). */
export const EdgeX = styled.span(({ theme }) => ({
  position: "absolute",
  left: 0,
  width: "100%",
  height: 1.5,
  background: theme.colors.azure,
  transformOrigin: "left center",
  transform: "scaleX(var(--p))",
  "&[data-edge='top']": { top: 0 },
  "&[data-edge='bottom']": { bottom: 0 },
}));

/** Trilho do lado direito: borda, alças e medida andam juntos. */
export const RightRail = styled.span({
  position: "absolute",
  inset: 0,
  transform: "translateX(calc((var(--p) - 1) * 100%))",
});

export const EdgeY = styled.span(({ theme }) => ({
  position: "absolute",
  top: 0,
  width: 1.5,
  height: "100%",
  background: theme.colors.azure,
  "&[data-edge='left']": { left: 0 },
  "&[data-edge='right']": { right: 0 },
}));

export const Grip = styled.span(({ theme }) => ({
  position: "absolute",
  width: 10,
  height: 10,
  background: theme.colors.white,
  border: `1.5px solid ${theme.colors.azure}`,
  "&[data-corner='tl']": { top: -4.25, left: -4.25 },
  "&[data-corner='bl']": { bottom: -4.25, left: -4.25 },
  "&[data-corner='tr']": { top: -4.25, right: -4.25 },
  "&[data-corner='br']": { bottom: -4.25, right: -4.25 },
}));

export const Measure = styled.span(({ theme }) => ({
  position: "absolute",
  top: "calc(100% + 10px)",
  right: 0,
  transform: "translateX(50%)",
  padding: "1px 6px",
  borderRadius: 3,
  background: theme.colors.azure,
  color: theme.colors.white,
  fontFamily: theme.fonts.sans,
  fontSize: 11,
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.5,
  whiteSpace: "nowrap",
  fontVariantNumeric: "tabular-nums",
}));

export const Intro = styled.p(({ theme }) => ({
  maxWidth: "20rem",
  fontSize: "0.875rem",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.625,
  color: theme.colors.secondaryLabel,
}));

/** Linha de baixo: redes + e-mail à esquerda; proposta + botão à direita. */
export const Bottom = styled.div(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.space[16],
  [theme.mq.lg]: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
}));

export const Reach = styled.div({
  display: "flex",
  flexDirection: "column",
});

export const Socials = styled.ul({
  display: "flex",
  flexDirection: "column",
  gap: 4,
  margin: 0,
  padding: 0,
  listStyle: "none",
});

export const SocialLink = styled.a(({ theme }) => ({
  fontFamily: theme.fonts.sans,
  fontSize: "clamp(1.5rem, 2.1vw, 1.875rem)",
  fontWeight: theme.fontWeights.medium,
  lineHeight: 1.2,
  letterSpacing: "-0.025em",
  color: theme.colors.label,
  textUnderlineOffset: "0.15em",
  "&[href]": { cursor: "pointer" },
  [theme.mq.hover]: { "&[href]:hover": { textDecoration: "underline" } },
}));

export const Email = styled.a(({ theme }) => ({
  marginTop: theme.space[6],
  fontSize: "0.875rem",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.43,
  color: theme.colors.secondaryLabel,
  [theme.mq.hover]: { "&[href]:hover": { color: theme.colors.label } },
}));

export const Offer = styled.div(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: theme.space[5],
  maxWidth: "24rem",
}));

export const Statement = styled.p(({ theme }) => ({
  fontFamily: theme.fonts.sans,
  fontSize: "clamp(1.125rem, 1.4vw, 1.25rem)",
  fontWeight: theme.fontWeights.regular,
  lineHeight: 1.375,
  color: theme.colors.label,
  // "projetos ambiciosos" em itálico serifado, como na referência.
  "& em": {
    fontFamily: theme.fonts.serif,
    fontStyle: "italic",
    letterSpacing: "-0.025em",
  },
}));

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 currentColor; }
  70% { box-shadow: 0 0 0 6px transparent; }
`;

/** Status de agenda com ponto pulsando (verde = disponível). */
export const Status = styled.p(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.space[2],
  fontSize: "0.75rem",
  fontWeight: theme.fontWeights.regular,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: theme.colors.secondaryLabel,
  "&::before": {
    content: '""',
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: theme.colors.yolk,
    color: theme.colors.yolk,
    animation: `${pulse} 2s ${theme.motion.easing.out} infinite`,
  },
}));

export const ButtonSpot = styled.div(({ theme }) => ({
  marginTop: theme.space[2],
}));
