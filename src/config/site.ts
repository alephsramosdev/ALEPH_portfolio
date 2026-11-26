/**
 * Dados do site usados em SEO, metadados, Open Graph e JSON-LD.
 * Ajuste aqui: nome, cargo, descrição e redes sociais.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  // `new URL` falha cedo (no build) se a variável vier malformada.
  if (explicit) return new URL(explicit).origin;

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

/** Só indexa em produção, evitando previews e ambientes locais no Google. */
function resolveIndexable(): boolean {
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === "production";
  return process.env.NODE_ENV === "production";
}

const url = resolveSiteUrl();

export const siteConfig = {
  name: "Aleph Ramos",
  title: "Aleph Ramos · Portfólio",
  description:
    "Portfólio de Aleph Ramos: projetos, experiências e formas de contato.",
  url,
  indexable: resolveIndexable(),
  language: "pt-BR",
  locale: "pt_BR",
  author: {
    name: "Aleph Ramos",
    jobTitle: "Desenvolvedor de software",
    /** Foto em /public (ex.: "/images/avatar.jpg"). Vazio = inicial do nome. */
    avatar: "/images/aleph.jpg" as string,
    /** Fotos da seção Sobre. Vazio = espaço reservado no lugar da foto. */
    photos: {
      personal: "/images/aleph-pessoal.jpg" as string,
      corporate: "" as string,
    },
  },
  keywords: [
    "Aleph Ramos",
    "portfólio",
    "desenvolvedor",
    "desenvolvimento web",
    "Next.js",
    "React",
    "TypeScript",
  ],
  /** E-mail de contato (botão "Enviar mensagem" e rodapé). */
  email: "" as string,
  /** Ano do © no rodapé. */
  copyrightYear: 2026,
  /** Deixe vazio o que não existir; entradas vazias são ignoradas. */
  social: {
    github: "" as string,
    linkedin: "" as string,
    instagram: "" as string,
    /** Usuário do X sem @ (vai para twitter:creator). */
    x: "" as string,
  },
} as const;

/** Redes exibidas no contato e no rodapé (na ordem da referência). */
export const contactLinks = [
  { label: "LinkedIn", url: siteConfig.social.linkedin },
  { label: "GitHub", url: siteConfig.social.github },
  { label: "Instagram", url: siteConfig.social.instagram },
];

/** URLs públicas de perfis, para `sameAs` no JSON-LD. */
export const socialProfiles = [
  siteConfig.social.github,
  siteConfig.social.linkedin,
  siteConfig.social.instagram,
  siteConfig.social.x ? `https://x.com/${siteConfig.social.x}` : "",
].filter((profile) => profile.length > 0);
