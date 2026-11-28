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
