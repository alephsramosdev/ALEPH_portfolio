"use client";

import styled from "@emotion/styled";
import Link from "next/link";

/** Botão principal em pílula (preto), com espaço para um ícone em círculo à direita. */
export const ButtonLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.space[3],
  height: "2.75rem",
  paddingInline: `${theme.space[5]} ${theme.space[1]}`,
  borderRadius: theme.radii.full,
  background: theme.colors.label,
  color: theme.colors.background,
  ...theme.text.subheadline,
  fontWeight: theme.fontWeights.light,
  transition: `background ${theme.motion.duration.base} ${theme.motion.easing.standard}`,

  [theme.mq.hover]: {
    "&:hover": {
      background: `color-mix(in srgb, ${theme.colors.label} 82%, ${theme.colors.white})`,
    },
    "&:hover > span": {
      transform: "translateX(2px)",
    },
  },
}));

/** Círculo do ícone dentro do `ButtonLink`. */
export const ButtonIcon = styled.span(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "2.25rem",
  height: "2.25rem",
  borderRadius: theme.radii.full,
  background: `color-mix(in srgb, ${theme.colors.white} 18%, transparent)`,
  transition: `transform ${theme.motion.duration.base} ${theme.motion.easing.out}`,
}));
