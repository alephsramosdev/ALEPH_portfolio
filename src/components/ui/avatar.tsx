"use client";

import styled from "@emotion/styled";
import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

type AvatarProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  /** Nome da pessoa; a inicial aparece quando não há foto. */
  name: string;
  /** Caminho da foto (ex.: "/images/avatar.jpg"). Opcional. */
  src?: string;
  /** Diâmetro em px (padrão: 28). */
  size?: number;
};

const Root = styled.span(({ theme }) => ({
  display: "inline-flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  borderRadius: theme.radii.full,
  background: theme.colors.label,
  color: theme.colors.background,
  fontFamily: theme.fonts.serif,
  lineHeight: 1,
  boxShadow: `0 0 0 1px ${theme.colors.separator}`,
}));

const Photo = styled(Image)({
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

/** Foto redonda; sem `src`, mostra a inicial do nome na serifada. */
export function Avatar({ name, src, size = 28, style, ...rest }: AvatarProps) {
  return (
    <Root {...rest} style={{ ...style, width: size, height: size, fontSize: size * 0.62 }}>
      {src ? (
        // O nome já aparece no texto ao lado; a foto é decorativa.
        <Photo src={src} alt="" width={size} height={size} />
      ) : (
        <span aria-hidden>{name.charAt(0)}</span>
      )}
    </Root>
  );
}
