"use client";

import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import type { CSSProperties } from "react";

/** Duração do ciclo do cursor que clica (e de tudo que sincroniza com ele). */
export const FIGMA_CLICK_CYCLE = "7s";

/** Entra, clica (~28%), passeia e volta. */
const clickPath = keyframes`
  0%, 100% { transform: translate(46px, 26px) scale(1); }
  22% { transform: translate(-34px, -16px) scale(1); }
  28% { transform: translate(-34px, -16px) scale(0.82); }
  32% { transform: translate(-34px, -16px) scale(1); }
  55% { transform: translate(6px, 18px) scale(1); }
  78% { transform: translate(52px, 4px) scale(1); }
`;

/** Flutua devagar, como alguém olhando o canvas. */
const floatPath = keyframes`
  0%, 100% { transform: translate(0, 0); }
  35% { transform: translate(10px, -8px); }
  70% { transform: translate(-6px, 6px); }
`;

type Tone = "azure" | "yolk" | "ink";
type Variant = "click" | "float";

const Root = styled("span", {
  shouldForwardProp: (prop) => prop !== "tone" && prop !== "variant",
})<{ tone: Tone; variant: Variant }>(({ theme, tone, variant }) => ({
  position: "absolute",
  zIndex: 3,
  display: "flex",
  alignItems: "flex-start",
  pointerEvents: "none",
  transformOrigin: "top left",
  color: theme.colors[tone],
  animation:
    variant === "click"
      ? `${clickPath} ${FIGMA_CLICK_CYCLE} cubic-bezier(0.65, 0, 0.35, 1) infinite`
      : `${floatPath} 9s ease-in-out infinite`,
  [theme.mq.reducedMotion]: {
    animation: "none",
    transform: variant === "click" ? "translate(10px, 14px)" : "none",
  },
}));

const Name = styled("span", {
  shouldForwardProp: (prop) => prop !== "tone",
})<{ tone: Tone }>(({ theme, tone }) => ({
  marginTop: 16,
  marginLeft: -2,
  padding: "2px 8px",
  borderRadius: "4px 10px 10px 10px",
  background: "currentColor",
  fontFamily: theme.fonts.sans,
  fontSize: 12,
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.4,
  whiteSpace: "nowrap",
  // Texto legível sobre a cor do cursor (preto no amarelo, branco no resto).
  "& > span": { color: tone === "yolk" ? theme.colors.label : theme.colors.white },
}));

type FigmaCursorProps = {
  /** Nome na etiqueta, como um colaborador no FigJam. */
  name: string;
  tone?: Tone;
  variant?: Variant;
  /** Posição dentro do pai (que precisa ser `position: relative`). */
  style?: CSSProperties;
};

/** Cursor de colaborador do Figma/FigJam. Decorativo. */
export function FigmaCursor({ name, tone = "azure", variant = "float", style }: FigmaCursorProps) {
  return (
    <Root tone={tone} variant={variant} style={style} aria-hidden data-figma="cursor">
      <svg width="20" height="22" viewBox="0 0 20 22" fill="currentColor">
        <path
          d="M1.5 1.2 18 9.4c.9.4.8 1.7-.2 2l-6.6 1.9-3.1 6.4c-.4.9-1.7.8-2-.2L1 2.5c-.3-.9.6-1.7 1.5-1.3Z"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <Name tone={tone}>
        <span>{name}</span>
      </Name>
    </Root>
  );
}
