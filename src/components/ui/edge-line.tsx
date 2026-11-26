"use client";

import styled from "@emotion/styled";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Linha fina e solta que atravessa a tela de uma borda à outra, por trás da
 * seção, desenhada junto com a rolagem, de um ponto ao outro. Bem discreta.
 *
 * O traçado é aleatório a cada visita (pontos espalhados ligados por curvas
 * suaves e, às vezes, uma volta solta no meio), sem forma exata. No servidor
 * sai um traçado fixo (pela `seed`), trocado no navegador antes de a linha
 * aparecer. O caminho é calculado na largura real em px, então não distorce.
 *
 * A seção precisa de `position: relative` e `isolation: isolate`.
 */

const Band = styled.svg(({ theme }) => ({
  position: "absolute",
  left: 0,
  bottom: 0,
  zIndex: -1,
  width: "100%",
  height: "clamp(240px, 42vh, 440px)",
  overflow: "visible",
  pointerEvents: "none",
  // Camada própria: redesenhar a linha não repinta o resto da seção.
  willChange: "transform",
  "& path": {
    fill: "none",
    stroke: `color-mix(in srgb, ${theme.colors.label} 14%, transparent)`,
    strokeWidth: 1.1,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
}));

/** Gerador pseudoaleatório pequeno e determinístico (mulberry32). */
function random(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Point = [x: number, y: number];

/** Curva suave passando por todos os pontos (Catmull-Rom → Bézier). */
function smooth(points: Point[]) {
  const n = (value: number) => value.toFixed(1);
  let d = `M${n(points[0][0])} ${n(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const [p1, p2] = [points[i], points[i + 1]];
    const p3 = points[i + 2] ?? p2;
    d +=
      ` C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)}` +
      ` ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)}` +
      ` ${n(p2[0])} ${n(p2[1])}`;
  }
  return d;
}

/** Traçado aleatório da borda esquerda (x = 0) até a direita (x = largura). */
function wanderingPath(width: number, height: number, seed: number) {
  const rand = random(seed);
  const between = (min: number, max: number) => min + (max - min) * rand();
  const steps = 4 + Math.floor(rand() * 3);

  const points: Point[] = Array.from({ length: steps + 1 }, (_, index) => {
    const x = index === 0 ? 0 : index === steps ? width : width * (index / steps + between(-0.04, 0.04));
    return [x, height * between(0.18, 0.82)];
  });

  // Metade das vezes, uma volta solta: o traço recua, contorna e cruza a si mesmo.
  if (rand() < 0.5) {
    const at = 1 + Math.floor(rand() * (steps - 1));
    const [x, y] = points[at];
    const r = Math.min(height * 0.18, width * 0.045) * between(0.7, 1.25);
    const side = rand() < 0.5 ? -1 : 1;
    points.splice(
      at + 1,
      0,
      [x + r * 1.1, y + side * r],
      [x - r * 0.3, y + side * r * 1.7],
      [x - r * 0.7, y + side * r * 0.5],
      [x + r * 0.9, y - side * r * 0.25],
    );
  }

  return smooth(points);
}

export function EdgeLine({ seed }: { seed: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const randomized = useRef(false);
  // Tamanho e traçado padrão no servidor; os reais chegam na montagem.
  const [shape, setShape] = useState({ width: 1440, height: 360, seed });

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      // Na primeira medida, sorteia o traçado desta visita.
      const nextSeed = randomized.current ? undefined : Math.floor(Math.random() * 2 ** 31);
      randomized.current = true;
      setShape((current) =>
        nextSeed === undefined && Math.abs(current.width - width) < 1 && Math.abs(current.height - height) < 1
          ? current
          : { width, height, seed: nextSeed ?? current.seed },
      );
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  // Desenho preso à rolagem, do começo (borda esquerda) ao fim (direita):
  // começa quando a faixa entra na tela e termina antes de ela sair, então dá
  // para ver a linha nascer e chegar ao outro lado. O traço é medido em px
  // (getTotalLength), igual em todos os navegadores; refeito quando o traçado
  // muda (sorteio na montagem, mudança de tamanho).
  useGSAP(
    () => {
      const path = ref.current?.querySelector("path");
      if (!path || prefersReducedMotion()) return;
      const length = Math.ceil(path.getTotalLength());
      gsap.fromTo(
        path,
        { strokeDasharray: length, strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 25%", scrub: 0.8 },
        },
      );
    },
    { scope: ref, dependencies: [shape], revertOnUpdate: true },
  );

  return (
    <Band ref={ref} viewBox={`0 0 ${shape.width} ${shape.height}`} preserveAspectRatio="none" aria-hidden>
      <path d={wanderingPath(shape.width, shape.height, shape.seed)} />
    </Band>
  );
}
