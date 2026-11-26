"use client";

import { useSyncExternalStore } from "react";

/**
 * De onde o projeto foi aberto nesta visita (só no navegador, em memória).
 *
 * O mesmo projeto aparece várias vezes na home (3× na roda da hero e 1× na
 * lista). A transição só funciona com UM elemento por nome; então só a
 * origem do clique recebe o nome, e a volta pousa nela de novo:
 * - "list": o card da lista de projetos;
 * - "wheel-<i>": o i-ésimo card da roda da hero.
 *
 * A lista também lê o slug na renderização para já abrir completa quando o
 * projeto estava escondido em "carregar todos".
 */
export type MorphOrigin = "list" | `wheel-${number}`;
export type MorphSource = { slug: string; origin: MorphOrigin };

let source: MorphSource | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Clique num card: guarda a origem antes da navegação começar. */
export function setMorphSource(slug: string, origin: MorphOrigin) {
  if (source?.slug === slug && source.origin === origin) return;
  source = { slug, origin };
  listeners.forEach((listener) => listener());
}

/**
 * A página de detalhe registra o projeto aberto. Se ele veio de um clique, a
 * origem é mantida; se não (link direto, "Mais projetos"), a volta vai para o
 * card da lista.
 */
export function rememberOpenedProject(slug: string) {
  if (source?.slug !== slug) setMorphSource(slug, "list");
}

export function lastOpenedProject() {
  return source?.slug ?? null;
}

/** Origem atual (null no servidor e antes de qualquer clique). */
export function useMorphSource() {
  return useSyncExternalStore(
    subscribe,
    () => source,
    () => null,
  );
}
