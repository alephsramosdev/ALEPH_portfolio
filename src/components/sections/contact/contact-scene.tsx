"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { addButtonDraw, addWords, onEnter, usePauseOffscreen } from "@/lib/motion";
import { ContactSection } from "./contact.styles";

/**
 * Contato, como na referência (Ember): o cartão chega como uma pílula (cantos
 * enormes, um pouco menor) e, conforme a rolagem, vira o cartão reto em
 * tamanho cheio (medido lá: do topo do cartão no pé da tela até ~30% do
 * topo). O tamanho anima por transform; os cantos, só na camada de fundo.
 *
 * Depois, a entrada na linguagem da hero: "Contato" sobe letra por letra, os
 * textos palavra por palavra, os links em sequência e o botão é desenhado.
 * E, presa à rolagem, uma seleção do Figma arrastada sobre o título, que
 * inverte as cores por onde passa.
 */
export function ContactScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // O ponto pulsando da agenda para quando a seção sai da tela.
  usePauseOffscreen(ref);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = gsap.utils.selector(root);

      // Seleção do Figma: a rolagem puxa a caixa para a direita sobre
      // "Contato" (--p de 0 a 1) e a medida acompanha, como no editor.
      const wrap = q("[data-select]")[0];
      const box = q("[data-select-box]")[0];
      const size = q("[data-select-size]")[0];
      if (wrap && box && size) {
        let full = { width: 0, height: 0 };
        const measure = () => {
          full = { width: box.offsetWidth, height: box.offsetHeight };
        };
        const paint = (p: number) => {
          wrap.style.setProperty("--p", p.toFixed(4));
          size.textContent = `${Math.max(1, Math.round(full.width * p))} × ${Math.round(full.height)}`;
        };
        measure();
        if (prefersReducedMotion()) paint(1);
        else {
          const state = { p: 0.02 };
          paint(state.p);
          gsap.to(state, {
            p: 1,
            ease: "none",
            onUpdate: () => paint(state.p),
            scrollTrigger: {
              trigger: wrap,
              start: "top 85%",
              end: "top 30%",
              scrub: 0.6,
              onRefresh: () => {
                measure();
                paint(state.p);
              },
            },
          });
        }
      }

      if (prefersReducedMotion()) return;
      const card = q("[data-card]")[0];
      const scroll = { trigger: card, start: "top bottom", end: "top 30%", scrub: 1 };

      gsap.fromTo(card, { scale: 0.9 }, { scale: 1, ease: "none", scrollTrigger: scroll });
      gsap.fromTo(
        q("[data-surface]"),
        { borderRadius: "38rem" },
        { borderRadius: "0rem", ease: "none", scrollTrigger: scroll },
      );

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: onEnter(card, "top 55%"),
      });
      tl.from(q("[data-anim='title'] [data-char]"), { yPercent: 70, autoAlpha: 0, duration: 0.9, stagger: 0.045 }, 0);
      addWords(tl, q("[data-anim='words'] [data-word]"), 0.25, 0.02);
      tl.from(q("[data-anim='link']"), { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, clearProps: "transform" }, 0.35)
        .from(q("[data-anim='email'], [data-anim='status']"), { autoAlpha: 0, duration: 0.6 }, 0.7);

      const cta = q("[data-anim='cta']")[0];
      if (cta) addButtonDraw(tl, cta, 0.8);
    },
    { scope: ref },
  );

  return (
    <ContactSection ref={ref} id="contato" aria-labelledby="contato-titulo">
      {children}
    </ContactSection>
  );
}
