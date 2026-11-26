"use client";

import isPropValid from "@emotion/is-prop-valid";
import styled from "@emotion/styled";
import type { CSSProperties } from "react";
import type { space } from "@/styles/tokens/scale";

type StackProps = {
  /** Espaço entre os filhos, em tokens de `space` (padrão: 4 = 1rem). */
  gap?: keyof typeof space;
  align?: CSSProperties["alignItems"];
};

// `align` é um atributo HTML válido (obsoleto), por isso é barrado à parte.
const ownProps = new Set(["gap", "align"]);

/** Empilha os filhos na vertical com espaçamento do tema. */
export const Stack = styled("div", {
  shouldForwardProp: (prop) => isPropValid(prop) && !ownProps.has(prop),
})<StackProps>(({ theme, gap = 4, align }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.space[gap],
  alignItems: align,
}));
