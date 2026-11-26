"use client";

import styled from "@emotion/styled";
import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Título de seção escrito à mão, com um rabisco duplo embaixo (um traço
 * longo e outro mais curto, como quem sublinha com caneta).
 *
 * Os traços têm `pathLength="1"`: animar o `stroke-dashoffset` de 1 a 0
 * "desenha" cada um. O próprio título faz isso ao entrar na tela.
 */

const Root = styled.div({
  display: "inline-flex",
  flexDirection: "column",
  alignItems: "center",
});

/** Discreto: pequeno, no traço fino da própria fonte e um pouco apagado. */
const SIZE = "clamp(2.125rem, 1.8rem + 0.9vw, 2.75rem)";

const Text = styled.h2(({ theme }) => ({
  fontFamily: theme.fonts.hand,
  fontSize: SIZE,
  fontWeight: 400,
  lineHeight: 1,
  letterSpacing: "0.02em",
  color: `color-mix(in srgb, ${theme.colors.label} 78%, transparent)`,
}));

const Lines = styled.svg(({ theme }) => ({
  display: "block",
  width: "70%",
  height: "0.36em",
  marginTop: "0.04em",
  fontSize: SIZE,
  overflow: "visible",
  color: `color-mix(in srgb, ${theme.colors.label} 60%, transparent)`,
  "& path": {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    vectorEffect: "non-scaling-stroke",
  },
}));

type ScribbleTitleProps = {
  /** id do título, para o `aria-labelledby` da seção. */
  id: string;
  children: ReactNode;
};

export function ScribbleTitle({ id, children }: ScribbleTitleProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Ao entrar na tela (uma vez): o título se escreve da esquerda para a
  // direita, como caneta, e o rabisco é desenhado embaixo em seguida.
  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const strokes = root.querySelectorAll("[data-scribble]");
      gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap
        .timeline({ scrollTrigger: { trigger: root, start: "top 85%", once: true } })
        .from(root.querySelector("h2"), {
          clipPath: "inset(-20% 100% -30% 0%)",
          duration: 0.9,
          ease: "power2.inOut",
          clearProps: "clipPath",
        })
        .to(strokes, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut", stagger: 0.25 }, 0.55);
    },
    { scope: ref },
  );

  return (
    <Root ref={ref}>
      <Text id={id}>{children}</Text>
      <Lines viewBox="0 0 120 16" preserveAspectRatio="none" aria-hidden>
        {/* Traços levemente tortos, como feitos à mão. */}
        <path data-scribble="" pathLength={1} d="M3 5.6C24 3.9 47 3.1 70 3.4C87 3.6 104 4.3 117 5.6" />
        <path data-scribble="" pathLength={1} d="M19 12.6C38 10.9 58 10.4 77 10.7C86 10.9 95 11.4 102 12.1" />
      </Lines>
    </Root>
  );
}
