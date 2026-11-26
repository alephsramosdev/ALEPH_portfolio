import { ViewTransition, type ReactNode } from "react";

/**
 * Embrulho de cada página para a transição entre rotas (View Transitions).
 * O tipo vem do link clicado:
 * - "nav-forward" (abrir um projeto): a página atual recua e some subindo; a
 *   nova chega subindo, um instante depois;
 * - "nav-back" (voltar): o detalhe desce e some; a home volta descendo.
 * Enquanto isso, a mídia do projeto voa entre o card e a capa (nome
 * compartilhado). Sem tipo (botão voltar do navegador), só o voo acontece.
 * As animações estão no CSS global (::view-transition-*).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "page-forward-in", "nav-back": "page-back-in", default: "none" }}
      exit={{ "nav-forward": "page-forward-out", "nav-back": "page-back-out", default: "none" }}
      default="none"
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>{children}</div>
    </ViewTransition>
  );
}
