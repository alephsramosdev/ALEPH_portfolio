"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "./gsap";

/**
 * Peças de animação compartilhadas pelas seções.
 *
 * Regras de desempenho seguidas em todo o site:
 * - só `transform` e `opacity` em animações presas à rolagem (o navegador
 *   compõe sem repintar); recorte e cor só em animações curtas, uma vez;
 * - entradas tocam uma vez (`once`), não ficam recalculando na rolagem;
 * - animações infinitas param quando a seção sai da tela.
 */

/** Gatilho de entrada: toca uma vez quando o elemento chega a ~78% da tela. */
export function onEnter(trigger: Element | null | undefined, start = "top 78%") {
  return { trigger: trigger ?? undefined, start, once: true } as const;
}

/**
 * Marca a seção com `data-offscreen` enquanto ela está fora da tela; o CSS
 * global pausa as animações infinitas dentro dela (roda, cursores, brilhos).
 */
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => element.toggleAttribute("data-offscreen", !entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}

type Timeline = gsap.core.Timeline;

/**
 * Seleção do Figma sendo "desenhada": o contorno é arrastado do canto de cima
 * à esquerda até o tamanho final, as alças surgem e a etiqueta conta a
 * medida. `outline` é o [data-figma="outline"] de um FigmaSelection.
 */
export function addSelectionDraw(tl: Timeline, outline: HTMLElement, at: number, duration = 0.85) {
  const frame = outline.parentElement;
  if (!frame) return tl;
  const { offsetWidth: width, offsetHeight: height } = frame;
  const drag = { duration, ease: "power3.inOut" };
  const measure = { width: 0, height: 0 };
  const writeMeasure = () => {
    const text = outline.querySelector("[data-figma='size']")?.firstChild;
    if (text) text.nodeValue = `${Math.round(measure.width)} × ${Math.round(measure.height)}`;
  };

  return (
    tl
      .from(outline, { autoAlpha: 0, duration: 0.15, ease: "none" }, at)
      // O contorno fica 6px para fora do conteúdo, por isso o +6.
      .from(outline, { right: width + 6, bottom: height + 6, ...drag, clearProps: "right,bottom" }, at)
      .to(measure, { width, height, ...drag, onUpdate: writeMeasure }, at)
      .from(
        outline.querySelectorAll("[data-figma='handle']"),
        { scale: 0, duration: 0.4, stagger: 0.06, ease: "back.out(3)", clearProps: "transform" },
        at,
      )
  );
}

/**
 * FigmaButton sendo desenhado: seleção arrastada, preenchimento azul da
 * esquerda para a direita, seta surgindo, texto "digitado" e, por fim, o
 * cursor (se houver). `root` é qualquer elemento que contenha o botão.
 */
export function addButtonDraw(tl: Timeline, root: Element, at: number) {
  const outline = root.querySelector<HTMLElement>("[data-figma='outline']");
  const button = root.querySelector<HTMLElement>("[data-figma='button']");
  if (!outline || !button) return tl;

  addSelectionDraw(tl, outline, at);
  tl.from(button, { clipPath: "inset(0% 100% 0% 0%)", duration: 0.65, ease: "power3.inOut", clearProps: "clipPath" }, at + 0.6)
    .from(button.querySelector("svg"), { scale: 0, rotation: -90, duration: 0.6, ease: "back.out(2)", clearProps: "transform" }, at + 0.95)
    .from(button.querySelectorAll("[data-char]"), { autoAlpha: 0, duration: 0.01, stagger: 0.035 }, at + 0.9);

  const cursor = root.querySelector("[data-figma='cursor']");
  if (cursor) tl.from(cursor, { autoAlpha: 0, duration: 0.6, ease: "power2.out" }, at + 1.5);
  return tl;
}

/** Palavras subindo de leve, uma a uma (textos corridos com SplitWords). */
export function addWords(tl: Timeline, words: ArrayLike<Element>, at: number, stagger = 0.025) {
  return tl.from(words, { y: 18, autoAlpha: 0, duration: 0.7, stagger, clearProps: "transform" }, at);
}
