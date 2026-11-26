"use client";

import styled from "@emotion/styled";

/** Limita a largura do conteúdo e aplica as margens laterais do layout. */
export const Container = styled.div(({ theme }) => ({
  width: "100%",
  maxWidth: theme.layout.maxWidth,
  marginInline: "auto",
  paddingInline: theme.layout.gutter,
}));
