/**
 * Tipografia.
 *
 * - Inter no lugar do SF Pro (a Apple não licencia o SF para a web).
 * - Instrument Serif para os títulos de display (só tem o peso 400).
 * - Escala baseada nos estilos de texto do iOS (Dynamic Type, tamanho Large
 *   padrão) do Human Interface Guidelines.
 */

export const fontFamily = {
  sans: "var(--font-inter), -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  serif: "var(--font-instrument-serif), Georgia, 'Times New Roman', serif",
  mono: "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace",
  hand: "var(--font-reenie-beanie), 'Bradley Hand', 'Segoe Print', cursive",
} as const;

export const fontWeight = {
  /** O mais fino das fontes variáveis do projeto (100–900). */
  thin: 100,
  extraLight: 200,
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

/**
 * Tracking dinâmico recomendado para a Inter (rsms.me/inter/dynmetrics):
 * mais aberto em tamanhos pequenos, mais fechado nos grandes, como o SF.
 */
const tracking = (px: number) =>
  `${(-0.0223 + 0.185 * Math.exp(-0.1745 * px)).toFixed(4)}em`;

const rem = (px: number) => `${px / 16}rem`;

type TextStyle = {
  fontFamily: string;
  fontSize: string;
  lineHeight: number;
  fontWeight: number;
  letterSpacing: string;
  fontStyle?: "normal" | "italic";
};

/** Estilo de texto do iOS: tamanho e entrelinha em pontos (= px na web). */
const apple = (size: number, leading: number, weight: number): TextStyle => ({
  fontFamily: fontFamily.sans,
  fontSize: rem(size),
  lineHeight: Number((leading / size).toFixed(3)),
  fontWeight: weight,
  letterSpacing: tracking(size),
});

/**
 * Títulos de display (Instrument Serif, no único peso que ela tem: 400),
 * fluidos entre mobile e desktop.
 */
const display = (
  min: number,
  fluid: string,
  max: number,
  lineHeight: number,
  letterSpacing: string,
): TextStyle => ({
  fontFamily: fontFamily.serif,
  fontSize: `clamp(${rem(min)}, ${fluid}, ${rem(max)})`,
  lineHeight,
  fontWeight: fontWeight.regular,
  letterSpacing,
});

export const textStyles = {
  // ~35px no celular (375px) → ~70px em 1070px de tela → teto de 72px.
  // Títulos grandes bem juntos (entrelinha < 1 e letras fechadas), mas sem
  // encostar: o "p" de uma linha não toca a letra alta da seguinte.
  displayLarge: display(32, "1rem + 5vw", 72, 0.96, "-0.03em"),
  displayMedium: display(36, "1.5rem + 2.5vw", 56, 1, "-0.03em"),
  displaySmall: display(28, "1.25rem + 1.5vw", 40, 1.05, "-0.02em"),

  // Todo o texto sans em light (300).
  largeTitle: apple(34, 41, fontWeight.light),
  title1: apple(28, 34, fontWeight.light),
  title2: apple(22, 28, fontWeight.light),
  title3: apple(20, 25, fontWeight.light),
  headline: apple(17, 22, fontWeight.light),
  body: apple(17, 22, fontWeight.light),
  callout: apple(16, 21, fontWeight.light),
  subheadline: apple(15, 20, fontWeight.light),
  footnote: apple(13, 18, fontWeight.light),
  caption1: apple(12, 16, fontWeight.light),
  caption2: apple(11, 13, fontWeight.light),
} satisfies Record<string, TextStyle>;

export type TextStyleName = keyof typeof textStyles;
