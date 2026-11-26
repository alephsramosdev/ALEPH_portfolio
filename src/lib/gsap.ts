"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Ponto único de entrada do GSAP: registra os plugins uma vez e reexporta.
 * Componentes importam daqui, nunca de "gsap" direto, para não esquecer o
 * registro de algum plugin.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };

/** Usuário pediu menos movimento no sistema: sem intro e sem rolagem suave. */
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
