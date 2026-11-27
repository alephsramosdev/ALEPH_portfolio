"use client";

import styled from "@emotion/styled";
import { PlusIcon } from "@phosphor-icons/react";
import { useId, useRef, useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

export type SkillItem = {
  title: string;
  description: string;
};

const List = styled.ul(({ theme }) => ({
  margin: 0,
  padding: 0,
  listStyle: "none",
  borderTop: `1px solid ${theme.colors.separator}`,
}));

const Item = styled.li(({ theme }) => ({
  borderBottom: `1px solid ${theme.colors.separator}`,
}));

const Trigger = styled.button(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.space[6],
  width: "100%",
  padding: "clamp(1.25rem, 2vw, 1.75rem) 0",
  border: 0,
  background: "none",
  cursor: "pointer",
  textAlign: "left",
  fontFamily: theme.fonts.sans,
  fontSize: "clamp(1.5rem, 1.1rem + 1.3vw, 2.5rem)",
  fontWeight: theme.fontWeights.light,
  lineHeight: 1.05,
  letterSpacing: "-0.03em",
  color: theme.colors.label,
}));

/** "+" que gira 45° e vira "×" (na cor de destaque) quando o item abre. */
const Icon = styled.span(({ theme }) => ({
  display: "inline-flex",
  flex: "none",
  fontSize: "1.5rem",
  color: theme.colors.label,
  transition: `transform ${theme.motion.duration.slow} ${theme.motion.easing.out}, color ${theme.motion.duration.base} ${theme.motion.easing.standard}`,
  "&[data-open='true']": {
    transform: "rotate(45deg)",
    color: theme.colors.azure,
  },
  [theme.mq.hover]: {
    [`${Trigger}:hover &[data-open='false']`]: { transform: "rotate(90deg)" },
  },
}));

/** Altura animada sem JS: a linha do grid vai de 0fr a 1fr. */
const Panel = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateRows: "0fr",
  transition: `grid-template-rows ${theme.motion.duration.slow} ${theme.motion.easing.out}`,
  "&[data-open='true']": { gridTemplateRows: "1fr" },
}));

const PanelInner = styled.div({
  minHeight: 0,
  overflow: "hidden",
});

const Description = styled.p(({ theme }) => ({
  maxWidth: "36rem",
  paddingBottom: "clamp(1.25rem, 2vw, 1.75rem)",
  ...theme.text.callout,
  lineHeight: 1.6,
  color: theme.colors.secondaryLabel,
}));

type SkillsAccordionProps = {
  items: SkillItem[];
  /** Índice do item que começa aberto. */
  defaultOpen?: number;
};

/**
 * Lista em acordeão: um item aberto por vez. Com a rolagem, os itens abrem e
 * fecham um a um, de cima para baixo, enquanto a lista passa pela tela (de
 * quando o topo dela chega a 70% da tela até percorrer a altura dos títulos
 * mais 45% da tela). Um clique
 * continua abrindo qualquer item; a rolagem só troca quando muda de faixa.
 */
export function SkillsAccordion({ items, defaultOpen }: SkillsAccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen ?? null);
  const baseId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const scrollIndex = useRef(-1);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: listRef.current,
        start: "top 70%",
        // Comprimento fixo (só os títulos, que não mudam de altura): abrir um
        // item não desloca as faixas da rolagem nem dispara outro recálculo.
        end: () => {
          const titles = [...(listRef.current?.querySelectorAll("h3") ?? [])].reduce((sum, h) => sum + h.offsetHeight, 0);
          return `+=${titles + window.innerHeight * 0.45}`;
        },
        onUpdate: (self) => {
          const index = Math.min(items.length - 1, Math.floor(self.progress * items.length));
          if (index === scrollIndex.current) return;
          scrollIndex.current = index;
          setOpen(index);
        },
      });
    },
    { scope: listRef },
  );

  return (
    <List ref={listRef}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-painel-${index}`;
        const triggerId = `${baseId}-botao-${index}`;

        return (
          <Item key={item.title} data-skill="">
            <h3>
              <Trigger
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                {item.title}
                <Icon data-open={isOpen} aria-hidden>
                  <PlusIcon weight="light" />
                </Icon>
              </Trigger>
            </h3>
            <Panel
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen}
              inert={!isOpen}
            >
              <PanelInner>
                <Description>{item.description}</Description>
              </PanelInner>
            </Panel>
          </Item>
        );
      })}
    </List>
  );
}
