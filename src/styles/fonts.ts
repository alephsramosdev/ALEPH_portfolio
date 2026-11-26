import { Geist_Mono, Instrument_Serif, Inter, Reenie_Beanie } from "next/font/google";

// Sans principal: Inter é a alternativa web mais próxima do SF Pro (Apple).
// Só o eixo de peso (sem o `opsz`, que quase dobrava o arquivo da fonte).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Serifada de display (títulos), com itálico para os destaques.
// Só existe no peso 400.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Letra de mão (caneta hidrográfica) dos títulos de seção, com o rabisco
// embaixo. Só existe no peso 400; tem os acentos do português.
const reenieBeanie = Reenie_Beanie({
  variable: "--font-reenie-beanie",
  subsets: ["latin"],
  weight: "400",
  // Só aparece abaixo da dobra: não disputa o carregamento da primeira tela.
  preload: false,
});

/** Classes que expõem as fontes como variáveis CSS (aplicar no <html>). */
export const fontVariables = [
  inter.variable,
  instrumentSerif.variable,
  geistMono.variable,
  reenieBeanie.variable,
].join(" ");
