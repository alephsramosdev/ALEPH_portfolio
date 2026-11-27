"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { addButtonDraw, onEnter } from "@/lib/motion";
import { rememberOpenedProject } from "@/components/sections/projects/opened-project";
import { Shell } from "./case-study.styles";

/**
 * Entrada da página do projeto: enquanto a mídia do card "voa" até a capa
 * (View Transition), o resto se monta em volta dela, em sequência: título,
 * ficha, texto e a linha de problema/solução/resultado. Mais abaixo, as
 * imagens da galeria, a chamada final (com o botão desenhado) e os próximos
 * projetos entram quando chegam na tela.
 */
export function CaseStudyScene({ slug, children }: { slug: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  // A home precisa saber qual projeto foi aberto para o caminho de volta.
  useEffect(() => rememberOpenedProject(slug), [slug]);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      gsap
        .timeline({ defaults: { ease: "power3.out" }, delay: 0.25 })
        .from(q("[data-enter='title']"), { yPercent: 60, autoAlpha: 0, duration: 1 }, 0)
        .from(q("[data-enter='back']"), { x: 16, autoAlpha: 0, duration: 0.8 }, 0.2)
        .from(q("[data-corner]"), { scale: 0, rotation: -90, duration: 0.6, stagger: 0.06, ease: "back.out(2.4)" }, 0.45)
        .from(q("[data-enter='fact']"), { y: 14, autoAlpha: 0, duration: 0.7, stagger: 0.07 }, 0.4)
        .from(q("[data-enter='text']"), { y: 26, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.3)
        .from(q("[data-enter='outcome']"), { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0.6);

      // Galeria: cada imagem sobe e aparece enquanto o zoom assenta, uma vez,
      // ao chegar na tela (só transform e opacidade).
      const shots = q<HTMLElement>("[data-shot]");
      gsap.set(shots, { y: 60, autoAlpha: 0 });
      gsap.set(shots.map((shot) => shot.firstElementChild), { scale: 1.15 });
      ScrollTrigger.batch(shots, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          batch.forEach((shot, index) => {
            gsap.to(shot, { y: 0, autoAlpha: 1, duration: 1, delay: index * 0.12, ease: "power3.out", clearProps: "transform" });
            gsap.to(shot.firstElementChild, { scale: 1, duration: 1.4, delay: index * 0.12, ease: "power3.out", clearProps: "transform" });
          }),
      });

      // Módulos: entram em sequência, uma vez, ao chegar na tela.
      const modules = q<HTMLElement>("[data-module]");
      if (modules.length) {
        gsap.set(modules, { y: 24, autoAlpha: 0 });
        ScrollTrigger.batch(modules, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", clearProps: "transform" }),
        });
      }

      // Chamada final: o título sobe e o botão é desenhado como no Figma.
      const cta = q("[data-enter='cta']")[0];
      if (cta) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: onEnter(cta, "top 75%") });
        tl.from(q("[data-enter='cta-text']"), { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1, clearProps: "transform" }, 0);
        addButtonDraw(tl, cta, 0.3);
      }

      gsap.from(q("[data-enter='more']"), {
        y: 60,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.12,
        scrollTrigger: { trigger: q("[data-enter='more']")[0], start: "top 85%", once: true },
      });
    },
    { scope: ref },
  );

  return <Shell ref={ref}>{children}</Shell>;
}
