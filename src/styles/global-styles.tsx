"use client";

import { css, Global } from "@emotion/react";
import { colorAliases, colors, colorVariablesCss } from "./tokens/colors";
import { zIndex } from "./tokens/scale";
import { fontFamily, textStyles } from "./tokens/typography";

const { body } = textStyles;

/**
 * Grão do papel: ruído (feTurbulence) virando pontinhos escuros e claros
 * com transparência, em partes iguais, então a cor média do fundo não muda.
 * `color-interpolation-filters: sRGB` mantém o ruído centrado em 0,5.
 */
const GRAIN_STRENGTH = 2.4;
const grain = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>" +
    "<filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>" +
    "<feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch' result='n'/>" +
    // Escuro onde o ruído < 0,5; claro onde > 0,5.
    `<feColorMatrix in='n' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${-GRAIN_STRENGTH} 0 0 0 ${GRAIN_STRENGTH / 2}' result='d'/>` +
    `<feColorMatrix in='n' type='matrix' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 ${GRAIN_STRENGTH} 0 0 0 ${-GRAIN_STRENGTH / 2}' result='l'/>` +
    "<feMerge><feMergeNode in='d'/><feMergeNode in='l'/></feMerge>" +
    "</filter><rect width='100%' height='100%' filter='url(#g)'/></svg>",
)}")`;

/**
 * Transições entre páginas (View Transitions, via <ViewTransition> do React).
 *
 * - project-morph: a mídia do projeto voa entre o card e a capa do detalhe.
 *   Curva longa e macia (sai rápido, assenta devagar), um leve desfoque no
 *   meio do voo esconde a interpolação dos pixels, e ela fica por cima de
 *   tudo enquanto voa.
 * - project-morph-part: os textos do pôster voam por cima da placa, cada um
 *   no seu par, com a mesma curva (não esticam quando a proporção muda).
 * - page-*: o resto da página. Ao abrir, a atual recua e some subindo e a
 *   nova chega subindo um instante depois (a mídia já está a caminho); ao
 *   voltar, o inverso, descendo. Só opacidade e deslocamento: as páginas são
 *   altas e escala/desfoque nelas custaria caro.
 * - grain: a textura fica parada por cima de tudo, sem piscar.
 */
const EASE_MORPH = "cubic-bezier(0.77, 0, 0.18, 1)";
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

const viewTransitionsCss = `
  ::view-transition {
    pointer-events: none;
  }

  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation-duration: 0.5s;
  }

  ::view-transition-group(.project-morph),
  ::view-transition-group(.project-morph-part) {
    z-index: 50;
    animation-duration: 0.9s;
    animation-timing-function: ${EASE_MORPH};
  }
  ::view-transition-group(.project-morph-part) {
    z-index: 51;
  }
  ::view-transition-image-pair(.project-morph),
  ::view-transition-image-pair(.project-morph-part) {
    animation: morph-soften 0.9s ${EASE_MORPH} both;
  }
  /* Card da roda (retrato) virando capa (4:3): as imagens cobrem a caixa e
     o que sobra é recortado; sem isso, a sobra aparecia como um fantasma. */
  ::view-transition-image-pair(.project-morph) {
    overflow: clip;
  }
  ::view-transition-old(.project-morph),
  ::view-transition-new(.project-morph) {
    height: 100%;
    object-fit: cover;
  }
  ::view-transition-old(.project-morph),
  ::view-transition-new(.project-morph),
  ::view-transition-old(.project-morph-part),
  ::view-transition-new(.project-morph-part) {
    animation-duration: 0.9s;
    animation-timing-function: ${EASE_MORPH};
  }
  @keyframes morph-soften {
    45% { filter: blur(2px) saturate(1.1); }
  }

  ::view-transition-old(.page-forward-out) {
    animation: 0.5s cubic-bezier(0.4, 0, 0.2, 1) both page-out-up;
  }
  ::view-transition-new(.page-forward-in) {
    animation: 0.8s ${EASE_OUT} 0.22s both page-in-up;
  }
  ::view-transition-old(.page-back-out) {
    animation: 0.45s cubic-bezier(0.4, 0, 0.2, 1) both page-out-down;
  }
  ::view-transition-new(.page-back-in) {
    animation: 0.8s ${EASE_OUT} 0.18s both page-in-down;
  }
  @keyframes page-out-up {
    to { opacity: 0; transform: translateY(-32px); }
  }
  @keyframes page-in-up {
    from { opacity: 0; transform: translateY(64px); }
  }
  @keyframes page-out-down {
    to { opacity: 0; transform: translateY(48px); }
  }
  @keyframes page-in-down {
    from { opacity: 0; transform: translateY(-40px); }
  }

  ::view-transition-group(grain) {
    z-index: 100;
    animation: none;
  }
  ::view-transition-old(grain) {
    display: none;
  }
  ::view-transition-new(grain) {
    animation: none;
  }

  @media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*),
    ::view-transition-old(*),
    ::view-transition-new(*),
    ::view-transition-image-pair(*) {
      animation-duration: 0s !important;
      animation-delay: 0s !important;
    }
  }
`;

const globalStyles = css`
  ${colorVariablesCss}

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  /* Sem scroll-behavior: smooth, quem suaviza a rolagem é o Lenis. */
  html {
    height: 100%;
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  body {
    margin: 0;
    min-height: 100%;
    display: flex;
    flex-direction: column;
    background: ${colors.background};
    color: ${colors.label};
    font-family: ${fontFamily.sans};
    font-size: ${body.fontSize};
    font-weight: ${body.fontWeight};
    line-height: ${body.lineHeight};
    letter-spacing: ${body.letterSpacing};
  }

  /*
   * Textura granulada por cima da página inteira (fundo, cards, fotos), como
   * papel: um <div data-grain> no layout. Camada fixa e sem blend: o
   * navegador só a compõe, sem repintar na rolagem. Não recebe clique nem
   * seleção. Tem nome próprio de transição para ficar parada (e por cima)
   * enquanto as páginas trocam.
   */
  [data-grain] {
    position: fixed;
    inset: 0;
    z-index: ${zIndex.grain};
    pointer-events: none;
    background-image: ${grain};
    background-size: 220px 220px;
    opacity: 0.14;
    view-transition-name: grain;
  }

  @media print {
    [data-grain] {
      display: none;
    }
  }

  ${viewTransitionsCss}

  /* Seção fora da tela (usePauseOffscreen): animações infinitas param. */
  [data-offscreen] *,
  [data-offscreen] *::before,
  [data-offscreen] *::after {
    animation-play-state: paused !important;
  }

  main {
    display: flex;
    flex: 1;
    flex-direction: column;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  figure,
  blockquote,
  dl,
  dd {
    margin: 0;
  }

  img,
  svg,
  video,
  canvas {
    display: block;
  }

  /* SVG fica de fora: com max-width ele encolhe a 0 dentro de flex. */
  img,
  video {
    max-width: 100%;
    height: auto;
  }

  input,
  button,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  a {
    color: inherit;
    text-decoration: inherit;
  }

  /* Regras do Lenis (lenis/dist/lenis.css). */
  html.lenis,
  html.lenis body {
    height: auto;
  }

  .lenis:not(.lenis-autoToggle).lenis-stopped {
    overflow: clip;
  }

  .lenis [data-lenis-prevent] {
    overscroll-behavior: contain;
  }

  .lenis.lenis-smooth iframe {
    pointer-events: none;
  }

  ::selection {
    background: color-mix(in srgb, ${colorAliases.accent} 28%, transparent);
  }

  :focus-visible {
    outline: 2px solid ${colorAliases.focusRing};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

export function GlobalStyles() {
  return <Global styles={globalStyles} />;
}
