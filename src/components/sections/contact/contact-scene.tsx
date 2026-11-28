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
 */
export function ContactScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // O ponto pulsando da agenda para quando a seção sai da tela.
  usePauseOffscreen(ref);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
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
