import { colorAliases, colors } from "./tokens/colors";
import {
  effects,
  layout,
  motion,
  mq,
  radii,
  shadows,
  space,
  zIndex,
} from "./tokens/scale";
import { fontFamily, fontWeight, textStyles } from "./tokens/typography";

/**
 * Tema do Emotion. As cores são `var(--color-*)`: o modo escuro e o alto
 * contraste são resolvidos no CSS, sem risco de divergência na hidratação.
 */
export const theme = {
  colors: { ...colors, ...colorAliases },
  fonts: fontFamily,
  fontWeights: fontWeight,
  text: textStyles,
  space,
  radii,
  shadows,
  effects,
  motion,
  mq,
  layout,
  zIndex,
} as const;

export type AppTheme = typeof theme;
