"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { addWords, onEnter, usePauseOffscreen } from "@/lib/motion";
import { AboutSection } from "./about.styles";

/**
 * Entrada do "Sobre mim", montada como a hero quando a seção chega na tela
 * (o título se escreve sozinho, no ScribbleTitle):
 * - as fotos sobem, a da esquerda primeiro, e o cursor "você" aparece;
 * - o texto sobe palavra por palavra e as formas no meio dele pulam;
 * - os tópicos entram e o contorno de cada um é desenhado à mão.
 * Depois, as fotos sobem e descem em ritmos opostos com a rolagem (parallax
 * só de transform, leve).
 *
 * Com "reduzir movimento", nada anima: tudo já aparece pronto.
 */
export function AboutScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // Brilhos, asterisco e cursor param quando a seção sai da tela.
  usePauseOffscreen(ref);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      // Contornos dos tópicos usam pathLength=1: offset 1 = escondido.
      const loops = q("[data-loop]");
      gsap.set(loops, { strokeDasharray: 1, strokeDashoffset: 1 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: onEnter(root, "top 70%"),
      });

      const [personal, corporate] = q("[data-photo]");
      tl.from(personal, { y: 70, autoAlpha: 0, scale: 0.94, duration: 1.1, clearProps: "transform" }, 0)
        .from(corporate, { y: 70, autoAlpha: 0, scale: 0.94, duration: 1.1, clearProps: "transform" }, 0.25)
        .from(q("[data-figma='cursor']"), { autoAlpha: 0, duration: 0.6 }, 1.2);

      addWords(tl, q("[data-anim='paragraph'] [data-word]"), 0.15, 0.018);
      tl.from(
        q("[data-shape]"),
        { scale: 0, rotation: -40, duration: 0.8, ease: "back.out(2)", stagger: 0.14, clearProps: "transform" },
        0.6,
      );

      tl.from(q("[data-topic]"), { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.1, clearProps: "transform" }, 0.95)
        .to(loops, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut", stagger: 0.1 }, 1.1);

      // Parallax: profundidade 1 sobe enquanto a página desce; negativa, desce.
      q<HTMLElement>("[data-parallax]").forEach((element) => {
        const depth = Number(element.dataset.parallax) || 0;
        gsap.fromTo(
          element,
          { yPercent: 14 * depth, rotation: 1.6 * depth },
          {
            yPercent: -14 * depth,
            rotation: -1.6 * depth,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.2 },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <AboutSection ref={ref} id="sobre" aria-labelledby="sobre-titulo">
      {children}
    </AboutSection>
  );
}
