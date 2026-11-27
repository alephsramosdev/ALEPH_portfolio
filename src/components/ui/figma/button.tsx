"use client";

import { keyframes, type CSSObject, type Theme } from "@emotion/react";
import styled from "@emotion/styled";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { SplitLetters } from "@/components/ui/split-letters";
import { FIGMA_CLICK_CYCLE, FigmaCursor } from "./cursor";
import { FigmaSelection } from "./selection";

/**
 * Botão com encenação de Figma/FigJam: sempre selecionado (contorno azul,
 * alças e medida real) e um cursor de colaborador que clica nele. O cursor e
 * o "afundar" do botão têm a mesma duração, então acontecem juntos.
 */

/** Botão afunda no instante do clique do cursor. */
const buttonPress = keyframes`
  0%, 26%, 33%, 100% { transform: scale(1); }
  29% { transform: scale(0.95); }
`;

const Root = styled.span({
  position: "relative",
  display: "inline-flex",
});

/**
 * Retângulo de cor sólida, com a seta num quadrado à esquerda e o texto em
 * maiúsculas, monoespaçado e espaçado: azul com o quadrado amarelo (o par
 * complementar da marca) e seta preta.
 *
 * Âncoras da própria página e mailto usam <a> (as âncoras rolam pelo Lenis,
 * em SmoothScroll); rotas do site ("/...") usam o <Link> do Next, para a
 * navegação ser instantânea e com transição.
 */
const buttonStyles = ({ theme }: { theme: Theme }): CSSObject => {
  const { azure, yolk, black, white } = theme.colors;

  return {
    position: "relative",
    zIndex: 1,
    display: "inline-flex",
    alignItems: "center",
    gap: theme.space[4],
    height: "3rem",
    padding: `0 ${theme.space[6]} 0 ${theme.space[2]}`,
    borderRadius: 2,
    background: azure,
    color: white,
    fontFamily: theme.fonts.mono,
    fontSize: "0.8125rem",
    fontWeight: theme.fontWeights.light,
    lineHeight: 1,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    transition: `background ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
    // Afunda no clique do cursor (só nos botões que têm o cursor).
    "&[data-pressed]": { animation: `${buttonPress} ${FIGMA_CLICK_CYCLE} ease-in-out infinite` },

    // Seta preta num quadrado amarelo.
    "& svg": {
      boxSizing: "content-box",
      padding: 9,
      borderRadius: 2,
      background: yolk,
      color: black,
      transition: `transform ${theme.motion.duration.base} ${theme.motion.easing.out}`,
    },

    [theme.mq.hover]: {
      "&:hover": {
        background: `color-mix(in srgb, ${azure} 82%, ${black})`,
        animationPlayState: "paused",
      },
      "&:hover svg": { transform: "translate(1px, -1px)" },
    },
  };
};

const ButtonAnchor = styled.a(buttonStyles);
const ButtonLink = styled(Link)(buttonStyles);

type FigmaButtonProps = {
  href: string;
  /** Nome no cursor de colaborador que clica no botão. Sem ele, sem cursor. */
  cursorName?: string;
  /** Texto do botão (a seta é sempre a mesma). */
  children: string;
  /** Tipos da transição de página (só para rotas, ex.: ["nav-back"]). */
  transitionTypes?: string[];
};

export function FigmaButton({ href, cursorName, children, transitionTypes }: FigmaButtonProps) {
  const content = (
    <>
      <ArrowUpRightIcon size={14} weight="bold" aria-hidden />
      {/* Letra por letra, para a intro "digitar" o texto. */}
      <SplitLetters copy={false}>{children}</SplitLetters>
    </>
  );

  return (
    <Root>
      <FigmaSelection showSize>
        {href.startsWith("/") ? (
          <ButtonLink
            href={href}
            transitionTypes={transitionTypes}
            aria-label={children}
            data-figma="button"
            data-pressed={cursorName ? "" : undefined}
          >
            {content}
          </ButtonLink>
        ) : (
          <ButtonAnchor
            href={href}
            // Links de fora (WhatsApp, LinkedIn) abrem em outra aba.
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={children}
            data-figma="button"
            data-pressed={cursorName ? "" : undefined}
          >
            {content}
          </ButtonAnchor>
        )}
      </FigmaSelection>
      {cursorName && (
        <FigmaCursor
          name={cursorName}
          tone="ink"
          variant="click"
          style={{ top: "50%", left: "100%" }}
        />
      )}
    </Root>
  );
}
