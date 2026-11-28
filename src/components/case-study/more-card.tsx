"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { MorphFlight } from "@/components/sections/projects/project-morph";
import { projectPath, projectTransitionName, type Project } from "@/config/projects";
import { MoreLink, MoreMedia, MoreRow } from "./case-study.styles";

/**
 * Card de "Mais projetos". O nome da transição só entra no card clicado:
 * assim, ao abrir outro projeto, só a mídia dele voa até a capa (os outros
 * cards não tentam se emparelhar com nada).
 */
export function MoreCard({ project, children }: { project: Project; children: ReactNode }) {
  const [active, setActive] = useState(false);

  return (
    <MoreLink
      style={project.accent ? ({ "--project-accent": project.accent } as CSSProperties) : undefined}
      href={projectPath(project.slug)}
      prefetch
      transitionTypes={["nav-forward"]}
      onClick={() => setActive(true)}
      data-enter="more"
    >
      <MorphFlight name={active ? projectTransitionName(project.slug) : undefined}>
        <MoreMedia>{children}</MoreMedia>
      </MorphFlight>
      <MoreRow>
        <p>{project.title}</p>
        <p>{project.category}</p>
      </MoreRow>
    </MoreLink>
  );
}
