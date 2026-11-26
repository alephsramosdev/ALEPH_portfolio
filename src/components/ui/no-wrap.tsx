import type { ReactNode } from "react";

/**
 * Mantém junto o que não pode quebrar de linha: uma palavra e a pontuação ou
 * a forma logo depois dela (com o texto picotado em palavras, a vírgula vira
 * um bloco próprio e poderia ir sozinha para a linha de baixo).
 */
export function NoWrap({ children }: { children: ReactNode }) {
  return <span style={{ whiteSpace: "nowrap" }}>{children}</span>;
}
