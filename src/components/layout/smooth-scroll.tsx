"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Rolagem suave (Lenis) no mesmo relógio do GSAP: o ticker do GSAP move o
 * Lenis e cada quadro de rolagem atualiza o ScrollTrigger, então animações
 * presas ao scroll nunca ficam um quadro atrasadas.
 *
 * Com "reduzir movimento" ligado, o Lenis segue o dedo/roda 1:1 e os saltos
 * para âncoras ficam instantâneos (`respectReducedMotion`, padrão do Lenis).
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ stopInertiaOnNavigate: true });

    lenis.on("scroll", ScrollTrigger.update);
    // Com as fontes finais carregadas, as alturas mudam: recalcula os gatilhos.
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
    /**
     * A página muda de altura depois de montar: "carregar todos" os projetos,
     * imagens, voltar de um projeto. Os gatilhos de rolagem guardam posições
     * em px; sem recalcular, as seções de baixo (como o acordeão de
     * Habilidades) disparam no lugar errado. Observa a altura do documento e
     * recalcula tudo quando ela para de mudar.
     */
    let lastHeight = document.documentElement.scrollHeight;
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    const heightObserver = new ResizeObserver(() => {
      const height = document.documentElement.scrollHeight;
      if (Math.abs(height - lastHeight) < 2) return;
      lastHeight = height;
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    heightObserver.observe(document.body);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    /**
     * Âncoras da própria página (#projetos, /#contato) rolam pelo Lenis. O
     * clique é tratado na captura e cancelado, assim o <Link> do Next não faz
     * o salto nativo por cima da animação.
     */
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === "_blank") return;

      const url = new URL(anchor.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;

      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target);
      if (url.hash !== location.hash) history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, { capture: true });

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      heightObserver.disconnect();
      clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
