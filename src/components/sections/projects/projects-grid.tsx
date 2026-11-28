"use client";

import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import { Children, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { lastOpenedProject } from "./opened-project";
import { CategoryFilter, type FilterOption } from "./category-filter";
import { Count, Grid, LoadMore, LoadMoreRow, Slot, Toolbar, Underline } from "./projects.styles";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

const readHash = () => window.location.hash;

/** Estado de antes da entrada: card abaixo e invisível, imagem com zoom, texto escondido. */
function hideSlots(slots: Element[]) {
  const part = (selector: string) => slots.flatMap((slot) => [...slot.querySelectorAll(selector)]);
  gsap.set(part("[data-card]"), { y: 70, autoAlpha: 0 });
  gsap.set(part("[data-media-inner]"), { scale: 1.18 });
  gsap.set(part("[data-reveal]"), { y: 22, autoAlpha: 0 });
}

/** Entrada dos cards, um depois do outro: sobe, aparece, o zoom assenta e o texto vem. */
function revealSlots(slots: Element[]) {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  slots.forEach((slot, index) => {
    const at = index * 0.14;
    tl.to(slot.querySelector("[data-card]"), { y: 0, autoAlpha: 1, duration: 1, clearProps: "transform" }, at)
      .to(slot.querySelector("[data-media-inner]"), { scale: 1, duration: 1.4, clearProps: "transform" }, at)
      .to(slot.querySelectorAll("[data-reveal]"), { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, clearProps: "transform" }, at + 0.3);
  });
  return tl;
}

type ProjectsGridProps = {
  /** Quantos aparecem antes de "carregar todos". */
  initial: number;
  /** Slugs na mesma ordem dos cards (para abrir já expandido ao voltar). */
  slugs: string[];
  /** Tipo de cada card, na mesma ordem (para o filtro). */
  kinds: string[];
  /** Categorias do filtro com a contagem ("todos" primeiro). */
  filters: FilterOption[];
  /** Título da seção, à esquerda do filtro. */
  title: ReactNode;
  children: ReactNode;
};

/**
 * Grade de projetos: mostra os primeiros, com o botão "carregar todos os N"
 * para o resto (todos já estão no HTML, para busca e leitores de tela).
 *
 * Entrada: cada card sobe e aparece enquanto o zoom da imagem assenta, e o
 * texto vem logo depois. Toca uma vez por card, sem ficar presa à rolagem.
 */
export function ProjectsGrid({ initial, slugs, kinds, filters, title, children }: ProjectsGridProps) {
  const items = Children.toArray(children);
  const remaining = Math.max(items.length - initial, 0);
  const [opened, setExpanded] = useState(remaining === 0);
  // Categoria escolhida: "todos" segue a lista com "carregar todos"; uma
  // categoria mostra todos os projetos dela.
  const [filter, setFilter] = useState("todos");
  const ref = useRef<HTMLDivElement>(null);

  // A lista já abre completa quando o projeto em foco estava escondido: ao
  // voltar do detalhe dele (lido na renderização, para o card existir no
  // mesmo commit da navegação) ou num link direto para /#projeto-<slug>.
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => "");
  const isHidden = (slug: string | null) => slug !== null && slugs.indexOf(slug) >= initial;
  const expanded =
    opened || isHidden(lastOpenedProject()) || isHidden(hash.replace(/^#projeto-/, ""));

  // Gatilho de entrada de cada card (para desligar os que o "carregar todos"
  // anima por conta própria).
  const triggers = useRef(new Map<Element, ScrollTrigger>());

  useGSAP(
    () => {
      const grid = ref.current;
      // Voltando de um projeto, a lista já foi vista: sem entrada (e o card
      // precisa estar visível para a mídia voltar até ele).
      if (!grid || prefersReducedMotion() || lastOpenedProject()) return;

      const slots = gsap.utils.toArray<HTMLElement>("[data-slot]", grid);
      hideSlots(slots);

      // Cada card entra uma vez ao chegar na tela; os que chegam juntos entram
      // em sequência. Só transform e opacidade (nada de recorte animado).
      ScrollTrigger.batch(slots, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => revealSlots(batch),
      }).forEach((trigger) => trigger.trigger && triggers.current.set(trigger.trigger, trigger));
    },
    { scope: ref },
  );

  /**
   * Abre o resto com calma: o botão some, a área da lista cresce suave (o que
   * vem abaixo desliza em vez de pular) e os cards novos sobem em sequência
   * enquanto ela abre, como uma cortina.
   */
  const showAll = () => {
    const wrapper = ref.current;
    if (!wrapper || prefersReducedMotion()) {
      flushSync(() => setExpanded(true));
      ScrollTrigger.refresh();
      return;
    }

    const newSlots = [...wrapper.querySelectorAll<HTMLElement>("[data-slot][hidden]")];
    newSlots.forEach((slot) => triggers.current.get(slot)?.kill());
    const before = wrapper.offsetHeight;

    gsap.to(wrapper.querySelector("[data-load-more]"), {
      autoAlpha: 0,
      y: 12,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        flushSync(() => setExpanded(true));
        hideSlots(newSlots);
        const after = wrapper.offsetHeight;
        gsap
          .timeline({ onComplete: () => ScrollTrigger.refresh() })
          .fromTo(
            wrapper,
            { height: before, overflow: "hidden" },
            { height: after, duration: 1, ease: "power3.inOut", clearProps: "height,overflow" },
            0,
          )
          .add(revealSlots(newSlots), 0.15);
      },
    });
  };

  const isVisible = (index: number) =>
    filter === "todos" ? expanded || index < initial : kinds[index] === filter;
  // Coluna de cada card visível (a da direita desce, como na referência).
  let order = 0;
  const columns = items.map((_, index) => (isVisible(index) ? (order++ % 2 === 1 ? "right" : "left") : undefined));

  /**
   * Troca de categoria: o grid some rápido, a lista muda e os cards da
   * categoria entram com a mesma animação da rolagem. Se o topo da lista
   * ficou acima da tela, volta até ele.
   */
  const changeFilter = (next: string) => {
    const wrapper = ref.current;
    const grid = wrapper?.querySelector<HTMLElement>("#lista-projetos");
    if (!wrapper || !grid || prefersReducedMotion()) {
      setFilter(next);
      return;
    }
    gsap.to(grid, {
      autoAlpha: 0,
      y: 16,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        flushSync(() => setFilter(next));
        const shown = [...grid.querySelectorAll<HTMLElement>("[data-slot]:not([hidden])")];
        shown.forEach((slot) => triggers.current.get(slot)?.kill());
        hideSlots(shown);
        gsap.set(grid, { autoAlpha: 1, y: 0 });
        revealSlots(shown);
        const top = wrapper.getBoundingClientRect().top;
        if (top < 0) window.scrollTo({ top: window.scrollY + top - 120, behavior: "instant" });
      },
    });
  };

  return (
    <div ref={ref}>
      <Toolbar>
        {title}
        <CategoryFilter options={filters} value={filter} onChange={changeFilter} />
      </Toolbar>

      <Grid id="lista-projetos">
        {items.map((item, index) => (
          <Slot key={slugs[index] ?? index} data-slot="" data-col={columns[index]} hidden={!isVisible(index)}>
            {item}
          </Slot>
        ))}
      </Grid>

      {filter === "todos" && !expanded && remaining > 0 && (
        <LoadMoreRow data-load-more="">
          <LoadMore
            type="button"
            onClick={showAll}
            aria-controls="lista-projetos"
            aria-expanded={false}
            aria-label={`Carregar todos os ${remaining} projetos restantes`}
          >
            Carregar todos os{" "}
            <Count>{remaining}</Count>
            <ArrowDownIcon size={14} weight="regular" aria-hidden data-arrow="" />
            <Underline viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden data-underline="">
              <path pathLength={1} d="M2 5.2C22 3.4 46 2.8 70 3.6C82 4 92 4.8 98 5.6" />
            </Underline>
          </LoadMore>
        </LoadMoreRow>
      )}
    </div>
  );
}
