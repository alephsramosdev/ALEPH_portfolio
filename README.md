# ALEPH_portfolio

Portfólio pessoal em Next.js 16 (App Router), TypeScript e Emotion.

## Rodando

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

Copie `.env.example` para `.env.local` e ajuste `NEXT_PUBLIC_SITE_URL`.

## Estrutura

```
src/
  app/                 rotas, layout, 404 e arquivos de metadados
    opengraph-image    imagem de compartilhamento (gerada no build)
    icon, apple-icon   favicon e ícone da Apple (gerados no build)
    manifest, robots, sitemap
  components/
    layout/            Container, Section, Stack
    sections/          blocos de página (Hero, ...)
    seo/               JsonLd
    ui/                primitivos (Text, TextLink, ...)
  config/site.ts       nome, descrição, URL, redes sociais: fonte do SEO
  lib/
    emotion-registry   SSR do Emotion no App Router
    og/                fontes e peças das imagens geradas
    seo/               metadados e dados estruturados (schema.org)
  styles/
    tokens/            cores, tipografia e escalas (fonte única)
    theme.ts           tema do Emotion montado a partir dos tokens
    global-styles.tsx  reset + variáveis CSS de cor
    fonts.ts           Inter, Instrument Serif e Geist Mono (next/font)
  types/               declarações de tipos (tema do Emotion)
```

## Estilo (Emotion)

O Emotion usa contexto do React, então componentes estilizados ficam em
módulos `"use client"`. Páginas e seções continuam Server Components e só
renderizam esses componentes.

```tsx
<Text as="h1" variant="displayLarge">Título</Text>
<Text variant="body" tone="secondary">Texto de apoio</Text>
```

Em estilos, use sempre o tema: `theme.colors.label`, `theme.space[4]`,
`theme.text.title2`, `theme.mq.md`.

## Tokens

- **Cores**: paleta da Apple. As cores do sistema e os cinzas vêm do Human
  Interface Guidelines (revisão de dez/2025), com variantes clara, escura e
  de alto contraste (`prefers-contrast: more`). As semânticas (label,
  background, fill, separator) seguem os valores do UIKit.
- **Tipografia**: escala dos estilos de texto do iOS (Large Title a
  Caption 2) com Inter, mais três tamanhos de display na serifada.
- **Escalas**: espaçamento (grade de 4px), raios, sombras, movimento,
  breakpoints e z-index.

## SEO

- Metadados globais em `src/lib/seo/metadata.ts`; para páginas novas use
  `createPageMetadata({ title, description, path })` e registre a rota em
  `src/app/sitemap.ts`.
- Fora de produção, `robots` e os metadados bloqueiam a indexação.
- JSON-LD de `Person` e `WebSite` no layout raiz.
