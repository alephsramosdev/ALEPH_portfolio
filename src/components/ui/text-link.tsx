"use client";

import styled from "@emotion/styled";
import Link from "next/link";

/** Link de texto na cor de link do sistema, com ícone opcional ao lado. */
export const TextLink = styled(Link)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.space[1],
  color: theme.colors.link,
  fontWeight: theme.fontWeights.light,
  textUnderlineOffset: "0.2em",
  [theme.mq.hover]: {
    "&:hover": {
      textDecoration: "underline",
    },
  },
}));
