"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { addButtonDraw, addWords, onEnter } from "@/lib/motion";
import { SkillsSection } from "./skills.styles";

/**
 * Entrada de "Habilidades", na linguagem da hero (o título se escreve sozinho,
 * no ScribbleTitle): a frase sobe palavra por palavra, o botão é desenhado
 * como um frame no Figma e a lista entra item a item.
 */
export function SkillsScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: onEnter(root, "top 70%"),
      });

      addWords(tl, q("[data-anim='statement'] [data-word]"), 0.35, 0.03);

      const actions = q("[data-anim='cta']")[0];
      if (actions) addButtonDraw(tl, actions, 0.9);

      tl.from(q("[data-skill]"), { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, clearProps: "transform" }, 0.2);
    },
    { scope: ref },
  );

  return (
    <SkillsSection ref={ref} id="habilidades" aria-labelledby="habilidades-titulo">
      {children}
    </SkillsSection>
  );
}
