import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactNode,
} from "react";

/**
 * Texto picotado em letras para animar letra por letra, já no HTML do
 * servidor: o GSAP só anima, não reescreve o DOM que o React controla.
 *
 * Cada palavra vira um span inline-block que não quebra no meio, com um span
 * por letra (`[data-word]` e `[data-char]`). Elementos dentro do texto
 * (destaques, itálico) são preservados e picotados por dentro. A versão
 * picotada é aria-hidden; leitores de tela ouvem a frase inteira por uma
 * cópia invisível ou, com `copy={false}`, pelo aria-label do elemento pai
 * (melhor em títulos e links: o texto não aparece duplicado para buscadores).
 */

const visuallyHidden: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
};

const wordStyle: CSSProperties = { display: "inline-block", whiteSpace: "nowrap" };
const charStyle: CSSProperties = { display: "inline-block" };

type WithChildren = { children?: ReactNode };

/** Texto puro de uma árvore React (para a cópia ou o aria-label). */
export function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<WithChildren>(node)) return textOf(node.props.children);
  return "";
}

function splitNode(node: ReactNode, chars: boolean): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      // Espaços ficam como texto: é neles que a linha pode quebrar.
      return String(child)
        .split(/(\s+)/)
        .map((part, index) =>
          part.trim() === "" ? (
            part
          ) : (
            <span key={index} data-word="" style={wordStyle}>
              {chars
                ? Array.from(part, (char, charIndex) => (
                    <span key={charIndex} data-char="" style={charStyle}>
                      {char}
                    </span>
                  ))
                : part}
            </span>
          ),
        );
    }

    if (isValidElement<WithChildren>(child) && child.props.children != null) {
      return cloneElement(child, undefined, splitNode(child.props.children, chars));
    }

    return child;
  });
}

/**
 * Só palavras (para textos corridos). Leitores de tela leem palavras em
 * spans normalmente, então não precisa de cópia nem de aria-hidden.
 */
export function SplitWords({ children }: { children: ReactNode }) {
  return <>{splitNode(children, false)}</>;
}

type SplitLettersProps = {
  children: ReactNode;
  /** Cópia invisível para leitores de tela. Desligue se o pai tiver aria-label. */
  copy?: boolean;
};

export function SplitLetters({ children, copy = true }: SplitLettersProps) {
  return (
    <>
      {copy && <span style={visuallyHidden}>{textOf(children)}</span>}
      <span aria-hidden>{splitNode(children, true)}</span>
    </>
  );
}
