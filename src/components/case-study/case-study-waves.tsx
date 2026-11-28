"use client";

import styled from "@emotion/styled";
import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Ondas do topo do estudo de caso (na referência, um tecido roxo com grão;
 * aqui, na cor predominante de cada projeto, sobre o creme): manchas elípticas suaves que
 * descem do topo para a direita, deixando a coluna da capa limpa. O grão vem
 * da textura global.
 *
 * Desempenho: as manchas já nascem suaves (gradientes, sem filtro de
 * desfoque) e a animação só move as camadas inteiras (transform), parando
 * quando o topo sai da tela.
 */

const Root = styled.div(({ theme }) => ({
  position: "absolute",
  inset: "-12% -8% -20%",
  zIndex: -1,
  pointerEvents: "none",
  overflow: "hidden",
  // Some antes do fim do topo, emendando no creme da página: uma camada
  // parada na cor do fundo por cima (máscara faria recompor a cada quadro).
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: `linear-gradient(to bottom, transparent 45%, ${theme.colors.background} 92%)`,
  },
}));

const Layer = styled.div({
  position: "absolute",
  inset: 0,
});

/** Mancha elíptica: cor no centro, sumindo nas bordas. */
const blob = (color: string, x: number, y: number, w: number, h: number, alpha = 1) =>
  `radial-gradient(${w}% ${h}% at ${x}% ${y}%, color-mix(in srgb, ${color} ${alpha * 100}%, transparent), transparent 70%)`;

/** Tinta da cor misturada ao branco (0–1 = quanto da cor fica). */
const tint = (color: string, amount: number) => `color-mix(in srgb, ${color} ${amount * 100}%, white)`;

/**
 * As duas camadas a partir de uma cor só: tons claros dela ao fundo e a cor
 * pura, com transparência, na frente. Sem cor, os azuis da marca.
 */
function layers(color?: string) {
  if (!color) {
    return {
      back: [
        blob("var(--color-mist)", 78, 18, 46, 62),
        blob("var(--color-sky)", 86, 10, 30, 40, 0.8),
        blob("var(--color-mist)", 58, 0, 36, 30),
      ].join(", "),
      front: [blob("var(--color-azure)", 94, 0, 22, 26, 0.45), blob("var(--color-sky)", 66, 6, 22, 22, 0.6)].join(", "),
    };
  }
  return {
    back: [
      blob(tint(color, 0.22), 78, 18, 46, 62),
      blob(tint(color, 0.45), 86, 10, 30, 40, 0.8),
      blob(tint(color, 0.18), 58, 0, 36, 30),
    ].join(", "),
    front: [blob(color, 94, 0, 22, 26, 0.4), blob(tint(color, 0.55), 66, 6, 22, 22, 0.6)].join(", "),
  };
}

export function CaseStudyWaves({ color }: { color?: string }) {
  const { back, front } = layers(color);
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const [backLayer, frontLayer] = gsap.utils.toArray<HTMLElement>("[data-layer]", root);
      // Deriva lenta e contínua, cada camada num ritmo: parece tecido respirando.
      const drift = [
        gsap.to(backLayer, { xPercent: -3, yPercent: 4, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1 }),
        gsap.to(frontLayer, { xPercent: 4, yPercent: -3, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 }),
      ];
      // Só anda enquanto o topo está na tela.
      gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => drift.forEach((tween) => (self.isActive ? tween.resume() : tween.pause())),
        },
      });
    },
    { scope: ref },
  );

  return (
    <Root ref={ref} aria-hidden>
      <Layer data-layer="" style={{ background: back }} />
      <Layer data-layer="" style={{ background: front }} />
    </Root>
  );
}
