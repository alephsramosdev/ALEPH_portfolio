"use client";

import { keyframes } from "@emotion/react";
import styled from "@emotion/styled";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

export type FilterOption = { value: string; label: string; count: number };

/**
 * Botão "Categoria · Todos (17)" que abre a lista de categorias, no padrão
 * dos botões do site: mono, maiúsculas, cantos retos e o contador num
 * quadrado. A escolhida fica no amarelo marca-texto.
 *
 * Teclado: setas andam pelas opções, Enter/Espaço escolhe, Esc fecha e volta
 * o foco ao botão. Clique fora também fecha. No celular ocupa a largura toda.
 */

const Root = styled.div(({ theme }) => ({
  position: "relative",
  width: "100%",
  [theme.mq.sm]: { width: "auto" },
}));

const Trigger = styled.button(({ theme }) => ({
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.space[3],
  height: 44,
  padding: `0 ${theme.space[3]} 0 ${theme.space[4]}`,
  border: `1px solid color-mix(in srgb, ${theme.colors.label} 22%, transparent)`,
  background: theme.colors.background,
  color: theme.colors.label,
  cursor: "pointer",
  fontFamily: theme.fonts.mono,
  fontSize: "0.75rem",
  fontWeight: theme.fontWeights.light,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  transition: `border-color ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
  [theme.mq.sm]: { minWidth: 300 },
  [theme.mq.hover]: { "&:hover": { borderColor: theme.colors.label } },
  "&:focus-visible": { outline: `2px solid ${theme.colors.focusRing}`, outlineOffset: 3 },
  "& [data-caret]": { transition: `transform ${theme.motion.duration.base} ${theme.motion.easing.out}` },
  "&[aria-expanded='true'] [data-caret]": { transform: "rotate(180deg)" },
}));

const Label = styled.span(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.space[2],
  minWidth: 0,
  "& > span": { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  "& [data-dim]": { color: theme.colors.secondaryLabel },
}));

const Count = styled.span(({ theme }) => ({
  display: "inline-grid",
  flex: "none",
  placeItems: "center",
  minWidth: "1.5rem",
  height: "1.5rem",
  paddingInline: 4,
  border: `1px solid currentColor`,
  fontVariantNumeric: "tabular-nums",
  letterSpacing: 0,
  fontSize: "0.6875rem",
  transition: "background-color 260ms cubic-bezier(0.22, 1, 0.36, 1), color 260ms cubic-bezier(0.22, 1, 0.36, 1)",
  [`[aria-checked='true'] &`]: { background: theme.colors.label, color: theme.colors.yolk, borderColor: theme.colors.label },
}));

const drop = keyframes`
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: none; }
`;

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

const Menu = styled.div(({ theme }) => ({
  position: "absolute",
  zIndex: 20,
  top: "calc(100% + 8px)",
  right: 0,
  left: 0,
  padding: 6,
  border: `1px solid color-mix(in srgb, ${theme.colors.label} 14%, transparent)`,
  background: theme.colors.background,
  boxShadow: "0 24px 48px -20px rgba(0, 0, 0, 0.25)",
  animation: `${drop} 320ms cubic-bezier(0.22, 1, 0.36, 1)`,
  [theme.mq.sm]: { left: "auto", minWidth: "100%" },
  [theme.mq.reducedMotion]: { animation: "none" },
}));

const Option = styled.button(({ theme }) => ({
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.space[4],
  minHeight: 44,
  padding: `0 ${theme.space[3]}`,
  border: 0,
  background: "transparent",
  color: theme.colors.label,
  cursor: "pointer",
  textAlign: "left",
  fontFamily: theme.fonts.mono,
  fontSize: "0.75rem",
  fontWeight: theme.fontWeights.light,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  // Fundo, check e texto deslizam juntos (hover e escolha sem salto).
  transition: `background-color 260ms ${ease}, color 260ms ${ease}`,
  "& > span:first-of-type": {
    display: "flex",
    alignItems: "center",
    gap: theme.space[2],
    transition: `transform 320ms ${ease}`,
  },
  "& [data-check]": {
    opacity: 0,
    transform: "scale(0.4)",
    transition: `opacity 220ms ${ease}, transform 320ms ${ease}`,
  },
  "&[aria-checked='true']": { background: theme.colors.yolk },
  "&[aria-checked='true'] [data-check]": { opacity: 1, transform: "none" },
  [theme.mq.reducedMotion]: { transition: "none", "& *": { transition: "none !important" } },
  [theme.mq.hover]: {
    "&:hover:not([aria-checked='true'])": { background: `color-mix(in srgb, ${theme.colors.label} 6%, transparent)` },
    "&:hover > span:first-of-type": { transform: "translateX(4px)" },
  },
  "&:focus-visible": { outline: `2px solid ${theme.colors.focusRing}`, outlineOffset: -2 },
}));

type CategoryFilterProps = {
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
};

export function CategoryFilter({ options, value, onChange }: CategoryFilterProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuId = useId();
  const current = options.find((option) => option.value === value) ?? options[0];

  // Clique fora fecha.
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  // Ao abrir, o foco vai para a opção escolhida.
  useEffect(() => {
    if (!open) return;
    const index = Math.max(0, options.findIndex((option) => option.value === value));
    optionRefs.current[index]?.focus();
  }, [open, options, value]);

  // A escolha aparece na lista (amarelo desliza para a opção) e só então o
  // menu fecha e o filtro aplica.
  const [picked, setPicked] = useState<string | null>(null);
  const choose = (next: string) => {
    if (picked) return;
    setPicked(next);
    window.setTimeout(() => {
      setOpen(false);
      setPicked(null);
      triggerRef.current?.focus();
      if (next !== value) onChange(next);
    }, prefersReducedMotion() ? 0 : 240);
  };
  const checked = picked ?? value;

  const onMenuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = optionRefs.current.findIndex((element) => element === document.activeElement);
    const focusAt = (next: number) => optionRefs.current[(next + options.length) % options.length]?.focus();
    const moves: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      Home: 0,
      End: options.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      focusAt(moves[event.key]);
    } else if (event.key === "Escape" || event.key === "Tab") {
      if (event.key === "Escape") event.preventDefault();
      setOpen(false);
      if (event.key === "Escape") triggerRef.current?.focus();
    }
  };

  return (
    <Root ref={rootRef}>
      <Trigger
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((isOpen) => !isOpen)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <Label>
          <span data-dim="">Categoria ·</span>
          <span>{current.label}</span>
          <Count>{current.count}</Count>
        </Label>
        <CaretDownIcon size={14} weight="regular" aria-hidden data-caret="" />
      </Trigger>

      {open && (
        <Menu id={menuId} role="menu" aria-label="Filtrar projetos por categoria" onKeyDown={onMenuKey}>
          {options.map((option, index) => (
            <Option
              key={option.value}
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={option.value === checked}
              onClick={() => choose(option.value)}
            >
              <span>
                <CheckIcon size={12} weight="bold" aria-hidden data-check="" />
                {option.label}
              </span>
              <Count>{option.count}</Count>
            </Option>
          ))}
        </Menu>
      )}
    </Root>
  );
}
