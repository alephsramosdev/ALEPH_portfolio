"use client";

import styled from "@emotion/styled";

/** Seção que ocupa a altura disponível e centraliza o conteúdo na vertical. */
export const Section = styled.section(({ theme }) => ({
  display: "flex",
  flex: 1,
  alignItems: "center",
  paddingBlock: theme.space[24],
}));
