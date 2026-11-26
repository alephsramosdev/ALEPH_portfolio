"use client";

import styled from "@emotion/styled";

/**
 * Container largo das seções de conteúdo (Projetos, Habilidades): margens
 * laterais de 64px numa tela de 1440px, escalando com a tela.
 */
export const WideContainer = styled.div({
  maxWidth: "90rem",
  marginInline: "auto",
  paddingInline: "clamp(1.25rem, 4.45vw, 4rem)",
});
