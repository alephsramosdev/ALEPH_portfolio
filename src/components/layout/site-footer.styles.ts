"use client";

import styled from "@emotion/styled";
import Link from "next/link";

/**
 * Rodapé no creme da página (com o grão global, sem fundo escuro): links em
 * cima e a assinatura (foto + @) ao centro, embaixo.
 */
export const Footer = styled.footer(({ theme }) => ({
  paddingTop: 80,
  paddingBottom: "clamp(2.5rem, 5vw, 4.5rem)",
  paddingInline: "clamp(1.25rem, 5.55vw, 5rem)",
  color: theme.colors.label,
}));

/** Linha de cima: contato · redes · navegação. No celular, empilhada. */
export const Row = styled.div(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.space[6],
  textAlign: "center",
  [theme.mq.lg]: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    alignItems: "center",
    textAlign: "left",
  },
}));

const small = {
  fontSize: "0.75rem",
  lineHeight: "16px",
} as const;

const muted = "var(--color-secondary-label)";

export const Identity = styled.div(({ theme }) => ({
  ...small,
  display: "flex",
  flexDirection: "column",
  gap: 4,
  color: muted,
  [theme.mq.lg]: { flexDirection: "row", gap: theme.space[6] },
  "& a:hover": { color: theme.colors.label },
}));

const linkList = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "8px 28px",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

const linkText = {
  ...small,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
} as const;

export const SocialList = styled.ul(({ theme }) => ({
  ...linkList,
  "& a": {
    ...linkText,
    color: theme.colors.label,
    transition: `opacity ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
  },
  "& a[href]:hover": { opacity: 0.6 },
}));

export const NavList = styled.ul(({ theme }) => ({
  ...linkList,
  [theme.mq.lg]: { justifySelf: "end" },
}));

export const NavLink = styled(Link)(({ theme }) => ({
  ...linkText,
  color: muted,
  transition: `color ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
  "&:hover": { color: theme.colors.label },
}));

/** No lugar do nome grande: a foto numa bolinha e o @ ao lado, ao centro. */
export const Signature = styled.a(({ theme }) => ({
  display: "flex",
  width: "fit-content",
  alignItems: "center",
  gap: theme.space[3],
  marginTop: theme.space[16],
  marginInline: "auto",
  fontSize: "1rem",
  fontWeight: theme.fontWeights.medium,
  letterSpacing: "-0.01em",
  color: theme.colors.label,
  transition: `opacity ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
  [theme.mq.hover]: { "&:hover": { opacity: 0.65 } },
}));

export const Avatar = styled.span(({ theme }) => ({
  position: "relative",
  flex: "none",
  width: 40,
  height: 40,
  overflow: "hidden",
  borderRadius: "50%",
  background: theme.colors.gray6,
  "& img": { objectFit: "cover" },
}));
