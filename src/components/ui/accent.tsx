"use client";

import styled from "@emotion/styled";
import type { ReactNode } from "react";

/**
 * Palavra em destaque, nas duas cores da marca: azul no texto ou amarelo como
 * marca-texto atrás da palavra (amarelo em texto some no fundo creme).
 */
export type AccentTone = "azure" | "yolk";

const Mark = styled("span", {
  shouldForwardProp: (prop) => prop !== "tone",
})<{ tone: AccentTone }>(({ theme, tone }) =>
  tone === "azure"
    ? { color: theme.colors.azure }
    : {
        // Faixa na metade de baixo da palavra, como um marca-texto. O
        // tamanho fica no background-size para a intro poder "pintá-la".
        backgroundImage: `linear-gradient(${theme.colors.yolk}, ${theme.colors.yolk})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "0 86%",
        backgroundSize: "100% 44%",
        paddingInline: "0.08em",
        marginInline: "-0.08em",
        WebkitBoxDecorationBreak: "clone",
        boxDecorationBreak: "clone",
      },
);

export function Accent({ tone, children }: { tone: AccentTone; children: ReactNode }) {
  return (
    <Mark tone={tone} data-tone={tone}>
      {children}
    </Mark>
  );
}
