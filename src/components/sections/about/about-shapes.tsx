"use client";

import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import Image from "next/image";
import { starPath } from "./paths";

/**
 * Formas que entram no meio do texto, no lugar de emojis (como na
 * referência designer-pop): pílula com foto, pílula de duas cores, brilhos e
 * um asterisco. Medidas em `em`, então acompanham o tamanho do texto; as
 * proporções são as da referência (pílula 1,7 × 0,62em; brilho 1,2em).
 *
 * Todas são decorativas (aria-hidden) e marcadas com `data-shape` para a
 * animação de entrada.
 */

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const twinkle = keyframes`
  0%, 100% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(0.86) rotate(12deg); }
`;

/** Base: em linha com o texto, centrada na altura das minúsculas. */
const Inline = styled.span({
  display: "inline-block",
  verticalAlign: "middle",
  // Afasta um pouco das palavras vizinhas sem depender de espaços.
  marginInline: "0.06em",
  lineHeight: 0,
  "& svg": { display: "block", width: "100%", height: "100%", overflow: "visible" },
});

/* ───────────── Pílula com foto ───────────── */

const PhotoShell = styled(Inline)(({ theme }) => ({
  position: "relative",
  width: "1.7em",
  height: "0.72em",
  overflow: "hidden",
  borderRadius: 999,
  background: theme.colors.mist,
  "& img": { objectFit: "cover", objectPosition: "50% 45%" },
}));

export function PhotoPill({ src }: { src?: string }) {
  return (
    <PhotoShell aria-hidden data-shape="">
      {src && <Image src={src} alt="" fill sizes="96px" />}
    </PhotoShell>
  );
}

/* ───────────── Pílula de duas cores ───────────── */

const PillShell = styled(Inline)({ width: "1.7em", height: "0.62em" });

/** Azul à esquerda, amarelo à direita, com a emenda ondulada. */
export function SplitPill() {
  return (
    <PillShell aria-hidden data-shape="">
      <svg viewBox="0 0 170 62">
        <rect width="170" height="62" rx="31" fill="var(--color-azure)" />
        <path
          d="M92 0H139A31 31 0 0 1 139 62H88C100 50 76 40 90 31C104 22 80 12 92 0Z"
          fill="var(--color-yolk)"
        />
      </svg>
    </PillShell>
  );
}

/* ───────────── Brilhos ───────────── */

const SparkleShell = styled(Inline)(({ theme }) => ({
  width: "1.2em",
  height: "1.2em",
  "& svg": { animation: `${twinkle} 3.2s ease-in-out infinite` },
  [theme.mq.reducedMotion]: { "& svg": { animation: "none" } },
}));

/** Uma estrela grande amarela e uma pequena azul (no lugar do ✨). */
export function Sparkle() {
  return (
    <SparkleShell aria-hidden data-shape="">
      <svg viewBox="0 0 40 40">
        <path d={starPath(0, 8, 30)} fill="var(--color-yolk)" />
        <path d={starPath(25, 1, 14)} fill="var(--color-azure)" />
      </svg>
    </SparkleShell>
  );
}

/* ───────────── Asterisco ───────────── */

const AsteriskShell = styled(Inline)(({ theme }) => ({
  width: "1.1em",
  height: "1.1em",
  "& svg": { animation: `${spin} 14s linear infinite` },
  [theme.mq.reducedMotion]: { "& svg": { animation: "none" } },
}));

/**
 * Asterisco grosso de 3 barras (6 pontas), em azul, girando devagar (no
 * lugar do 🎨): forma reta e firme, e o símbolo do código.
 */
export function Asterisk() {
  return (
    <AsteriskShell aria-hidden data-shape="">
      <svg viewBox="0 0 64 64">
        <g stroke="var(--color-azure)" strokeWidth="11" strokeLinecap="round">
          <path d="M32 9v46" />
          <path d="M12.1 20.5l39.8 23" />
          <path d="M12.1 43.5l39.8-23" />
        </g>
      </svg>
    </AsteriskShell>
  );
}
