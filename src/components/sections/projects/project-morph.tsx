"use client";

import Link from "next/link";
import { createContext, useContext, ViewTransition, type ComponentProps, type ReactNode } from "react";
import { projectPath, projectTransitionName } from "@/config/projects";
import { setMorphSource, useMorphSource, type MorphOrigin } from "./opened-project";

/**
 * Nome da mídia que está voando (ou nada). As partes dela (os textos do
 * pôster) herdam o nome para voar junto, cada uma no seu par.
 */
const FlightName = createContext<string | undefined>(undefined);

/**
 * Mídia de um projeto que pode "voar" até a capa da página dele (e voltar).
 * `name` fixo (capa do detalhe, card clicado em "Mais projetos") ou nenhum.
 */
export function MorphFlight({ name, children }: { name?: string; children: ReactNode }) {
  return (
    <FlightName.Provider value={name}>
      <ViewTransition name={name} share="project-morph" default="none">
        {children}
      </ViewTransition>
    </FlightName.Provider>
  );
}

/**
 * Mídia de um card da home. Só recebe o nome da transição se for a origem do
 * clique (ver opened-project): assim o mesmo projeto pode aparecer várias
 * vezes na home sem nomes repetidos.
 */
export function ProjectMorph({
  slug,
  origin,
  children,
}: {
  slug: string;
  origin: MorphOrigin;
  children: ReactNode;
}) {
  const source = useMorphSource();
  const isSource = source?.slug === slug && source.origin === origin;

  return <MorphFlight name={isSource ? projectTransitionName(slug) : undefined}>{children}</MorphFlight>;
}

/**
 * Parte da mídia que voa por conta própria (categoria e título do pôster).
 * Separada da placa de cor, ela não é esticada nem recortada quando o card
 * muda de proporção (retrato na roda, 4:3 na capa): só cresce e endireita.
 */
export function MorphPart({ part, children }: { part: string; children: ReactNode }) {
  const name = useContext(FlightName);

  return (
    <ViewTransition name={name ? `${name}-${part}` : undefined} share="project-morph-part" default="none">
      {children}
    </ViewTransition>
  );
}

type ProjectLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  slug: string;
  origin: MorphOrigin;
};

/**
 * Link para a página do projeto que marca a origem no clique. A marcação é
 * síncrona (evento de clique), então o nome já está no elemento certo quando
 * a transição da navegação começa.
 */
export function ProjectLink({ slug, origin, ...props }: ProjectLinkProps) {
  return (
    <Link
      {...props}
      href={projectPath(slug)}
      transitionTypes={["nav-forward"]}
      onClick={() => setMorphSource(slug, origin)}
    />
  );
}
