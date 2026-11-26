"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { addButtonDraw, usePauseOffscreen } from "@/lib/motion";
import { HeroSection } from "./hero.styles";

/**
 * Seção da hero com a intro animada (GSAP). As peças são marcadas no HTML:
 * `data-anim` (brilho, roda, título, apoio, botão), `data-char`/`data-word`
 * (letras e palavras, vindas do SplitLetters) e `data-figma` (partes da
 * seleção do botão).
 *
 * Ordem: o brilho acende e a roda entra girando; o título sobe letra por
 * letra e o marca-texto amarelo é passado; o apoio sobe palavra por palavra;
 * o botão é "desenhado" como um frame no Figma (contorno arrastado do canto
 * com a medida contando, preenchimento azul, seta e texto digitado) e, por
 * fim, o cursor aparece.
 */
/**
 * A intro toca uma vez por visita: ao voltar de um projeto, a hero já aparece
 * pronta. (Marcado só ao terminar: no modo estrito do React, o efeito roda
 * duas vezes seguidas e a segunda precisa tocar.)
 */
let introPlayed = false;

export function HeroIntro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // A roda, o cursor e o clique do botão param quando a hero sai da tela.
  usePauseOffscreen(ref);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      // Se a rede de segurança do CSS já mostrou tudo (JS muito lento), não
      // apaga a tela para animar de novo.
      const revealedByCss = root
        .querySelector("[data-anim]")
        ?.getAnimations()
        .some((animation) => Number(animation.currentTime) >= 2600);

      if (prefersReducedMotion() || revealedByCss || introPlayed) {
        root.removeAttribute("data-intro");
        return;
      }

      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          introPlayed = true;
        },
      });

      // Degradê e roda: a roda entra girando e desacelera até o giro normal.
      tl.from(q("[data-anim='glow']"), { autoAlpha: 0, yPercent: -25, duration: 1.8, ease: "power2.out" }, 0)
        .from(q("[data-anim='wheel']"), { autoAlpha: 0, duration: 1.4, ease: "power2.out" }, 0.1)
        .from(q("[data-anim='rotor']"), { rotation: -32, duration: 2.6, ease: "expo.out" }, 0.1);

      // Título: cada linha vira uma máscara e as letras sobem de baixo dela.
      const lines = q<HTMLElement>("[data-anim='headline'] [data-line]");
      gsap.set(lines, { clipPath: "inset(-0.3em -0.3em -0.2em -0.3em)" });
      tl.from(
        q("[data-anim='headline'] [data-char]"),
        {
          yPercent: 130,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.016,
          // Letras no lugar: a máscara sai (não corta itálicos nem acentos).
          onComplete: () => lines.forEach((line) => line.style.removeProperty("clip-path")),
        },
        0.3,
      );

      // Marca-texto amarelo passado da esquerda para a direita, depois que
      // a 2ª linha sobe.
      tl.from(
        q("[data-anim='headline'] [data-tone='yolk']"),
        { backgroundSize: "0% 44%", duration: 0.7, ease: "power2.inOut" },
        1,
      );

      // Texto de apoio: palavra por palavra, subindo de leve.
      tl.from(
        q("[data-anim='lead'] [data-word]"),
        { y: 14, autoAlpha: 0, duration: 0.8, stagger: 0.03, clearProps: "transform" },
        0.95,
      );

      // Botão desenhado como um frame no Figma.
      const cta = root.querySelector("[data-anim='cta']");
      if (cta) addButtonDraw(tl, cta, 1.35);

      // Estados iniciais aplicados: pode mostrar (ainda antes do 1º quadro).
      root.removeAttribute("data-intro");
    },
    { scope: ref },
  );

  return (
    <HeroSection ref={ref} data-intro="pending" aria-labelledby="hero-title">
      {children}
    </HeroSection>
  );
}
