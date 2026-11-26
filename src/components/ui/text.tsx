"use client";

import isPropValid from "@emotion/is-prop-valid";
import styled from "@emotion/styled";
import type { TextStyleName } from "@/styles/tokens/typography";

const tones = {
  primary: "label",
  secondary: "secondaryLabel",
  tertiary: "tertiaryLabel",
  accent: "accent",
} as const;

export type TextTone = keyof typeof tones;

type TextProps = {
  /** Estilo da escala tipográfica (padrão: `body`). */
  variant?: TextStyleName;
  /** Hierarquia de cor, como os labels da Apple (padrão: `primary`). */
  tone?: TextTone;
};

const ownProps = new Set(["variant", "tone"]);

/** Texto com a escala tipográfica do tema. Use `as` para trocar a tag. */
export const Text = styled("p", {
  shouldForwardProp: (prop) => isPropValid(prop) && !ownProps.has(prop),
})<TextProps>(({ theme, variant = "body", tone = "primary" }) => ({
  ...theme.text[variant],
  color: theme.colors[tones[tone]],
}));

/** Destaque em itálico (na serifada, vira o itálico da Instrument Serif). */
export const Emphasis = styled.em({
  fontStyle: "italic",
});

/** Destaque forte: um peso acima do texto light, herdando a cor em volta. */
export const Strong = styled.strong(({ theme }) => ({
  fontWeight: theme.fontWeights.regular,
}));
