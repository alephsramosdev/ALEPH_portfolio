/**
 * Paleta de cores: a da Apple (sistema, cinzas, semânticas) mais a da marca
 * (amarelo e azul complementares, com preto e branco).
 *
 * Fonte única de verdade: daqui saem as variáveis CSS (claro, escuro e alto
 * contraste) e as referências tipadas usadas no tema do Emotion.
 */

export type ColorToken = {
  light: string;
  dark: string;
  /** Variante "Increased contrast" (aplicada com `prefers-contrast: more`). */
  lightHC?: string;
  darkHC?: string;
};

/**
 * Cores do sistema: valores oficiais do Human Interface Guidelines
 * (developer.apple.com/design/human-interface-guidelines/color),
 * revisão de dez/2025 (Liquid Glass).
 */
const system = {
  red: { light: "#FF383C", dark: "#FF4245", lightHC: "#E9152D", darkHC: "#FF6165" },
  orange: { light: "#FF8D28", dark: "#FF9230", lightHC: "#C55300", darkHC: "#FFA056" },
  yellow: { light: "#FFCC00", dark: "#FFD600", lightHC: "#A16A00", darkHC: "#FEDF43" },
  green: { light: "#34C759", dark: "#30D158", lightHC: "#008932", darkHC: "#4AD968" },
  mint: { light: "#00C8B3", dark: "#00DAC3", lightHC: "#008575", darkHC: "#54DFCB" },
  teal: { light: "#00C3D0", dark: "#00D2E0", lightHC: "#008198", darkHC: "#3BDDEC" },
  cyan: { light: "#00C0E8", dark: "#3CD3FE", lightHC: "#007EAE", darkHC: "#6DD9FF" },
  blue: { light: "#0088FF", dark: "#0091FF", lightHC: "#1E6EF4", darkHC: "#5CB8FF" },
  indigo: { light: "#6155F5", dark: "#6D7CFF", lightHC: "#564ADE", darkHC: "#A7AAFF" },
  purple: { light: "#CB30E0", dark: "#DB34F2", lightHC: "#B02FC2", darkHC: "#EA8DFF" },
  pink: { light: "#FF2D55", dark: "#FF375F", lightHC: "#E7124D", darkHC: "#FF8AC4" },
  brown: { light: "#AC7F5E", dark: "#B78A66", lightHC: "#956D51", darkHC: "#DBA679" },
} satisfies Record<string, ColorToken>;

/** Cinzas do sistema (iOS/iPadOS): valores oficiais do HIG. */
const grays = {
  gray: { light: "#8E8E93", dark: "#8E8E93", lightHC: "#6C6C70", darkHC: "#AEAEB2" },
  gray2: { light: "#AEAEB2", dark: "#636366", lightHC: "#8E8E93", darkHC: "#7C7C80" },
  gray3: { light: "#C7C7CC", dark: "#48484A", lightHC: "#AEAEB2", darkHC: "#545456" },
  gray4: { light: "#D1D1D6", dark: "#3A3A3C", lightHC: "#BCBCC0", darkHC: "#444446" },
  gray5: { light: "#E5E5EA", dark: "#2C2C2E", lightHC: "#D8D8DC", darkHC: "#363638" },
  gray6: { light: "#F2F2F7", dark: "#1C1C1E", lightHC: "#EBEBF0", darkHC: "#242426" },
} satisfies Record<string, ColorToken>;

/**
 * Cores semânticas do UIKit (label, background, fill, separator).
 * A Apple não publica esses valores no HIG; estes são os medidos pela
 * comunidade (iOS 13+) e amplamente usados como referência.
 */
const semantic = {
  label: { light: "#000000", dark: "#FFFFFF" },
  secondaryLabel: { light: "rgba(60, 60, 67, 0.6)", dark: "rgba(235, 235, 245, 0.6)" },
  tertiaryLabel: { light: "rgba(60, 60, 67, 0.3)", dark: "rgba(235, 235, 245, 0.3)" },
  quaternaryLabel: { light: "rgba(60, 60, 67, 0.18)", dark: "rgba(235, 235, 245, 0.16)" },
  placeholderText: { light: "rgba(60, 60, 67, 0.3)", dark: "rgba(235, 235, 245, 0.3)" },

  // Fundo da página: o creme da marca (abaixo), não o branco do iOS.
  background: { light: "#FFFCE4", dark: "#000000" },
  secondaryBackground: { light: "#F2F2F7", dark: "#1C1C1E" },
  tertiaryBackground: { light: "#FFFFFF", dark: "#2C2C2E" },

  groupedBackground: { light: "#F2F2F7", dark: "#000000" },
  secondaryGroupedBackground: { light: "#FFFFFF", dark: "#1C1C1E" },
  tertiaryGroupedBackground: { light: "#F2F2F7", dark: "#2C2C2E" },

  fill: { light: "rgba(120, 120, 128, 0.2)", dark: "rgba(120, 120, 128, 0.36)" },
  secondaryFill: { light: "rgba(120, 120, 128, 0.16)", dark: "rgba(120, 120, 128, 0.32)" },
  tertiaryFill: { light: "rgba(118, 118, 128, 0.12)", dark: "rgba(118, 118, 128, 0.24)" },
  quaternaryFill: { light: "rgba(116, 116, 128, 0.08)", dark: "rgba(118, 118, 128, 0.18)" },

  separator: { light: "rgba(60, 60, 67, 0.29)", dark: "rgba(84, 84, 88, 0.6)" },
  opaqueSeparator: { light: "#C6C6C8", dark: "#38383A" },
} satisfies Record<string, ColorToken>;

/** Cores do projeto (não são da Apple). */
const custom = {
  white: { light: "#FFFFFF", dark: "#FFFFFF" },
  black: { light: "#000000", dark: "#000000" },
  /** Tinta do material translúcido (usar com `effects.glass`). */
  glass: { light: "rgba(255, 255, 255, 0.72)", dark: "rgba(29, 29, 31, 0.72)" },
  /** Fundo escuro do contato e do rodapé (quase preto). */
  ink: { light: "#0A0A0A", dark: "#0A0A0A" },
  /** Texto claro sobre o `ink`. */
  onInk: { light: "#F0F0F0", dark: "#F0F0F0" },
} satisfies Record<string, ColorToken>;

/**
 * Paleta da marca, montada pelo círculo cromático: amarelo e azul são
 * complementares (opostos no círculo das cores-luz), o par de maior contraste
 * de matiz; preto e branco são os neutros. Cada cor tem tintas (misturada ao
 * branco) e o azul tem uma sombra (misturado ao preto):
 *
 *   amarelo: cream (fundo) · butter · yolk (gema, a cor cheia)
 *   azul:    mist · sky · azure (o azul da Apple) · navy
 *
 * Uso: azure em texto e ação; yolk em blocos e marca-texto (nunca em texto
 * sobre o creme, some); ink e white nas superfícies.
 */
const brand = {
  /** Amarelo-ovo bem claro: fundo da página. */
  cream: { light: "#FFFCE4", dark: "#FFFCE4" },
  butter: { light: "#FFEFA6", dark: "#FFEFA6" },
  yolk: { light: "#FFC414", dark: "#FFC414" },
  mist: { light: "#E6F1FC", dark: "#E6F1FC" },
  sky: { light: "#99C6F4", dark: "#99C6F4" },
  /**
   * Azul da Apple (o dos botões do apple.com). 4,5:1 sobre o creme e com
   * texto branco por cima: passa no AA mesmo em letra pequena, o que o azul
   * do iOS (#0088FF) não faz.
   */
  azure: { light: "#0071E3", dark: "#0071E3" },
  navy: { light: "#002D5B", dark: "#002D5B" },
} satisfies Record<string, ColorToken>;

export const palette = { ...system, ...grays, ...semantic, ...custom, ...brand };

export type ColorName = keyof typeof palette;

const toKebab = (value: string) =>
  value.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();

export const colorVar = (name: ColorName) => `--color-${toKebab(name)}`;

const colorNames = Object.keys(palette) as ColorName[];

/** Referências `var(--color-*)` para uso nos estilos. */
export const colors = Object.fromEntries(
  colorNames.map((name) => [name, `var(${colorVar(name)})`]),
) as Record<ColorName, string>;

/** Aliases de uso comum, apontando para cores da paleta. */
export const colorAliases = {
  accent: colors.azure,
  link: colors.azure,
  focusRing: colors.azure,
} as const;

/** Cores da marca que pintam blocos (cards, selos), com o texto legível sobre cada uma. */
export type BrandTone = "yolk" | "azure" | "ink" | "sky" | "white";

export const brandTones: Record<BrandTone, { fill: string; text: string }> = {
  yolk: { fill: colors.yolk, text: colors.label },
  azure: { fill: colors.azure, text: colors.white },
  ink: { fill: colors.ink, text: colors.white },
  sky: { fill: colors.sky, text: colors.label },
  white: { fill: colors.white, text: colors.label },
};

const declarations = (mode: keyof ColorToken) =>
  colorNames
    .map((name) => {
      const value = (palette[name] as ColorToken)[mode];
      return value ? `${colorVar(name)}: ${value};` : "";
    })
    .join("");

/**
 * O site é sempre claro, mesmo com o sistema no modo escuro. Os valores
 * escuros ficam na paleta: mudar para `true` liga o modo escuro automático.
 */
export const darkModeEnabled = false;

const darkModeCss = `
  @media (prefers-color-scheme: dark) {
    :root { color-scheme: dark; ${declarations("dark")} }
  }
  @media (prefers-color-scheme: dark) and (prefers-contrast: more) {
    :root { ${declarations("darkHC")} }
  }
`;

/**
 * CSS com as variáveis de cor. A ordem dos blocos importa: escuro + alto
 * contraste precisa vir por último para sobrescrever os anteriores.
 */
export const colorVariablesCss = `
  :root {
    color-scheme: light;
    ${declarations("light")}
  }
  @media (prefers-contrast: more) {
    :root { ${declarations("lightHC")} }
  }
  ${darkModeEnabled ? darkModeCss : ""}
`;
