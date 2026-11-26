"use client";

import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";

/** Rede de segurança da intro: se o JS não rodar, o conteúdo aparece. */
const revealFallback = keyframes`
  to { visibility: visible; }
`;

/** Texto de apoio: ~16px no celular → 18px no desktop, 1/4 do título. */
const LEAD_SIZE = "clamp(1rem, 0.94rem + 0.3vw, 1.125rem)";

/**
 * Hero com a roda de cards: o centro da roda fica logo abaixo do pé da seção
 * e o texto acima, dentro do arco. `--r` é o raio da roda (≈47vw, como na
 * referência); a altura da seção acompanha o raio para o arco caber.
 */
export const HeroSection = styled.section(({ theme }) => ({
  /*
   * Geometria da hero, toda em CSS (sem medir no JS, sem salto de layout).
   * De baixo para cima: padding, botão, apoio, título, vão até o card do
   * topo, o card e o respiro até o topo da página. A roda (raio --r, centro
   * no pé da hero + --wheel-drop) se ajusta para essa pilha caber na tela.
   */
  // Título: o tamanho do token, mas no máximo 9% da altura (telas baixas).
  "--title-size": `min(${theme.text.displayLarge.fontSize}, 9svh)`,
  "--hero-pb": "clamp(2.5rem, 6svh, 5rem)",
  // Altura do texto de apoio: 2 linhas no desktop, até 3 no celular (com
  // folga; errar para mais só deixa a roda um pouco mais alta).
  "--hero-lead": "clamp(3.5rem, 6.9rem - 5.5vw, 4.75rem)",
  // Bloco de texto acima do padding: título de 3 linhas, margem, apoio,
  // margem e botão de 3rem.
  "--hero-text": `calc(3 * ${theme.text.displayLarge.lineHeight} * var(--title-size) + ${theme.space[6]} + var(--hero-lead) + ${theme.space[10]} + 3rem)`,
  // Vão entre o card do topo e o título: os cards vizinhos, inclinados,
  // descem mais que ele e não podem encostar na 1ª linha.
  "--title-gap": "4rem",
  // Respiro desejado entre o card do topo e o topo da página.
  "--top-gap": "clamp(2.5rem, 9svh, 7rem)",
  // Raio da roda: ≈47vw como na referência, mas menor em telas baixas para
  // sobrar o --top-gap (a altura do card é 0,3666R; a seleção soma 12px).
  // Mínimo de 34rem: abaixo disso o arco não passa por cima do título.
  "--r":
    "clamp(34rem, min(47.4vw, calc((100svh - var(--hero-pb) - var(--hero-text) - var(--title-gap) - var(--top-gap) - 12px) / 0.3666)), 47.5rem)",
  "--card-w": "calc(var(--r) * 0.308)",
  "--card-h": "calc(var(--r) * 0.3666)",
  // Deslocamento do centro da roda em relação ao pé da hero: o que deixa o
  // pé do card do topo (a 0,8167R do centro, +6px da seleção) exatamente a
  // --title-gap do título. Sobe a roda quando falta espaço; desce no máximo
  // 5rem quando sobra (aí o vão até o título cresce).
  "--wheel-drop":
    "clamp(-8rem, calc(var(--r) * 0.8167 - 6px - var(--hero-pb) - var(--hero-text) - var(--title-gap)), clamp(2.5rem, 5vw, 5rem))",
  position: "relative",
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-end",
  // A tela inteira (ou o que o arco pede, em telas altas); em telas muito
  // baixas, cresce o suficiente para o card do topo não ser cortado.
  minHeight:
    "max(min(100svh, calc(var(--r) + 24rem)), calc(var(--card-h) + 12px + 2rem + var(--hero-pb) + var(--hero-text) + var(--title-gap)))",
  paddingTop: theme.space[24],
  paddingBottom: "var(--hero-pb)",
  // A metade de baixo da roda e o cursor do botão ficam escondidos.
  overflow: "clip",

  // Antes da intro (data-intro="pending" vem do servidor), as peças animadas
  // ficam invisíveis para não piscarem; a intro remove o atributo no mesmo
  // quadro em que aplica os estados iniciais. Sem JS, aparecem em 3s.
  [theme.mq.motionSafe]: {
    "&[data-intro='pending'] [data-anim]": {
      visibility: "hidden",
      animation: `${revealFallback} 0s 3s forwards`,
    },
  },
}));

/**
 * Brilho do topo nas cores da marca: um ponto azul no centro que clareia para
 * azul-claro e some nas bordas, sobre o creme (o azul, complementar do
 * amarelo, dá o contraste). O grão vem da textura global da página.
 */
const glowStops: [color: string, position: number][] = [
  ["rgba(230, 241, 252, 0)", 0],
  ["#E6F1FC", 17],
  ["#C2DCF8", 31],
  ["#8DBFF2", 42],
  ["#5AA2EC", 50],
  ["#8DBFF2", 58],
  ["#C2DCF8", 69],
  ["#E6F1FC", 83],
  ["rgba(230, 241, 252, 0)", 100],
];

/**
 * Queda vertical medida na referência (média da faixa central), em px numa
 * tela de 1440px: opacidade × altura. Some por completo em 260px (18vw).
 */
const GLOW_HEIGHT = 260;
const glowFade: [opacity: number, y: number][] = [
  [1, 0],
  [0.95, 15],
  [0.85, 30],
  [0.73, 45],
  [0.63, 60],
  [0.49, 80],
  [0.37, 100],
  [0.26, 125],
  [0.16, 150],
  [0.09, 175],
  [0.045, 200],
  [0.012, 230],
  [0, 260],
];

/** Brilho no topo da página. Decorativo: não recebe clique. */
export const Glow = styled.div({
  position: "absolute",
  inset: "0 0 auto",
  height: `max(${(GLOW_HEIGHT / 1440) * 100}vw, 11rem)`,
  pointerEvents: "none",
  background: `linear-gradient(to right, ${glowStops
    .map(([color, position]) => `${color} ${position}%`)
    .join(", ")})`,
  maskImage: `linear-gradient(to bottom, ${glowFade
    .map(([opacity, y]) => `rgba(0, 0, 0, ${opacity}) ${((y / GLOW_HEIGHT) * 100).toFixed(1)}%`)
    .join(", ")})`,
});

export const Content = styled.div(({ theme }) => ({
  // Acima do degradê do topo e da roda de cards.
  position: "relative",
  zIndex: 1,
  // A caixa do bloco é larga: não pode roubar o clique dos cards da roda
  // atrás dela. Só o título, o texto e o botão recebem o mouse.
  pointerEvents: "none",
  "& > *": { pointerEvents: "auto" },
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  // Halo na cor do fundo atrás do texto: card que passar perto some por
  // baixo (o grão global fica por cima, então o halo não aparece).
  "&::before": {
    content: '""',
    position: "absolute",
    inset: "-12% -10%",
    zIndex: -1,
    background: `radial-gradient(closest-side, ${theme.colors.background} 62%, transparent)`,
    pointerEvents: "none",
  },
}));

export const Headline = styled.h1(({ theme }) => ({
  ...theme.text.displayLarge,
  fontSize: "var(--title-size)",
  color: theme.colors.label,
}));

/** Linha fixa do título: as 3 linhas são sempre as mesmas, em qualquer tela. */
export const HeadlineLine = styled.span({
  display: "block",
});

/**
 * Texto de apoio: bem menor que o título (~1/4), light, em cinza quente e
 * com medida curta para quebrar em 2 linhas equilibradas no desktop.
 */
export const Lead = styled.p(({ theme }) => ({
  maxWidth: "34rem",
  marginTop: theme.space[6],
  fontFamily: theme.fonts.sans,
  fontSize: LEAD_SIZE,
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.55,
  letterSpacing: "-0.005em",
  color: `color-mix(in srgb, ${theme.colors.label} 64%, transparent)`,
  textWrap: "balance",
}));

export const Actions = styled.div(({ theme }) => ({
  marginTop: theme.space[10],
}));
