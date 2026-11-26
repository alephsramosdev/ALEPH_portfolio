"use client";

import { useMorphSource } from "@/components/sections/projects/opened-project";
import { Back } from "./case-study.styles";

/**
 * "← Voltar" para o lugar de onde o projeto foi aberto: se veio da roda da
 * hero, volta ao topo da home (e a mídia voa de volta para o mesmo card da
 * roda); senão, para o card na lista de projetos.
 */
export function BackLink({ slug }: { slug: string }) {
  const source = useMorphSource();
  const fromWheel = source?.slug === slug && source.origin.startsWith("wheel-");

  return (
    <Back href={fromWheel ? "/" : `/#projeto-${slug}`} transitionTypes={["nav-back"]} data-enter="back">
      <span aria-hidden>←</span> Voltar
    </Back>
  );
}
