/** Espaçamento em grade de 4px. A chave é o múltiplo de 4. */
export const space = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
  40: "10rem",
} as const;

export const radii = {
  none: "0",
  xs: "0.375rem",
  sm: "0.625rem",
  md: "0.875rem",
  lg: "1.25rem",
  xl: "1.75rem",
  full: "9999px",
} as const;

export const shadows = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.06), 0 1px 1px rgba(0, 0, 0, 0.04)",
  md: "0 4px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.06)",
  lg: "0 12px 32px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08)",
} as const;

export const effects = {
  /** Material translúcido; combinar com `colors.glass` no fundo. */
  glass: "saturate(180%) blur(20px)",
} as const;

export const motion = {
  duration: {
    fast: "150ms",
    base: "250ms",
    slow: "400ms",
  },
  easing: {
    standard: "cubic-bezier(0.25, 0.1, 0.25, 1)",
    out: "cubic-bezier(0.16, 1, 0.3, 1)",
    inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  },
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

/** Media queries prontas para usar como chave em estilos de objeto. */
export const mq = {
  sm: `@media (min-width: ${breakpoints.sm}px)`,
  md: `@media (min-width: ${breakpoints.md}px)`,
  lg: `@media (min-width: ${breakpoints.lg}px)`,
  xl: `@media (min-width: ${breakpoints.xl}px)`,
  hover: "@media (hover: hover) and (pointer: fine)",
  reducedMotion: "@media (prefers-reduced-motion: reduce)",
  motionSafe: "@media (prefers-reduced-motion: no-preference)",
} as const;

export const layout = {
  maxWidth: "80rem",
  gutter: "clamp(1.25rem, 4vw, 3rem)",
} as const;

export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  toast: 50,
  /** Textura de grão por cima de tudo (não recebe clique). */
  grain: 60,
} as const;
