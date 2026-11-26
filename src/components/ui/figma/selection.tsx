"use client";

import styled from "@emotion/styled";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Seleção do Figma em volta de qualquer elemento: contorno, alças nos cantos
 * e, opcionalmente, a etiqueta com a medida real (L × A). No azul da marca,
 * o mesmo tom da seleção do Figma.
 */

const Wrapper = styled("span", {
  shouldForwardProp: (prop) => prop !== "fill",
})<{ fill: boolean }>(({ fill }) =>
  fill
    ? { position: "relative", display: "block", width: "100%", height: "100%" }
    : { position: "relative", display: "inline-flex", verticalAlign: "middle" },
);

const Outline = styled.span(({ theme }) => ({
  position: "absolute",
  inset: -6,
  zIndex: 2,
  border: `1.5px solid ${theme.colors.azure}`,
  pointerEvents: "none",
}));

const Handle = styled.span(({ theme }) => ({
  position: "absolute",
  width: 8,
  height: 8,
  background: theme.colors.white,
  border: `1.5px solid ${theme.colors.azure}`,
  "&[data-corner='tl']": { top: -4.5, left: -4.5 },
  "&[data-corner='tr']": { top: -4.5, right: -4.5 },
  "&[data-corner='bl']": { bottom: -4.5, left: -4.5 },
  "&[data-corner='br']": { bottom: -4.5, right: -4.5 },
}));

const SizeTag = styled.span(({ theme }) => ({
  position: "absolute",
  top: "calc(100% + 6px)",
  left: "50%",
  transform: "translateX(-50%)",
  padding: "1px 5px",
  borderRadius: 3,
  background: theme.colors.azure,
  color: theme.colors.white,
  fontFamily: theme.fonts.sans,
  fontSize: 11,
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.5,
  whiteSpace: "nowrap",
  fontVariantNumeric: "tabular-nums",
}));

type FigmaSelectionProps = {
  children: ReactNode;
  /** Mostra a etiqueta "L × A" com a medida real do conteúdo. */
  showSize?: boolean;
  /** Ocupa todo o espaço do pai (para selecionar um bloco inteiro). */
  fill?: boolean;
};

export function FigmaSelection({ children, showSize = false, fill = false }: FigmaSelectionProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!showSize || !element) return;

    const observer = new ResizeObserver(() => {
      setSize({
        width: Math.round(element.offsetWidth),
        height: Math.round(element.offsetHeight),
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [showSize]);

  return (
    <Wrapper ref={wrapperRef} fill={fill}>
      {children}
      {/* data-figma: ganchos para as animações (ex.: a intro da hero). */}
      <Outline aria-hidden data-figma="outline">
        <Handle data-corner="tl" data-figma="handle" />
        <Handle data-corner="tr" data-figma="handle" />
        <Handle data-corner="bl" data-figma="handle" />
        <Handle data-corner="br" data-figma="handle" />
        {showSize && size && (
          // Um só nó de texto: a intro da hero conta a medida nele.
          <SizeTag data-figma="size">{`${size.width} × ${size.height}`}</SizeTag>
        )}
      </Outline>
    </Wrapper>
  );
}
