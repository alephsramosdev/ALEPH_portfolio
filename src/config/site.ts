import { asset } from "@/lib/asset";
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
    avatar: asset("/images/aleph.jpg") as string,
    /** Fotos da seção Sobre. Vazio = espaço reservado no lugar da foto. */
    photos: {
      personal: asset("/images/aleph-pessoal.jpg") as string,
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
  /** E-mail de contato (Contato e rodapé). Vazio = não aparece. */
  email: "" as string,
  /**
   * WhatsApp do botão "Enviar mensagem": só dígitos, com país e DDD
   * (ex.: "5511987654321"). Vazio = o botão usa o e-mail ou o LinkedIn.
   */
  whatsapp: "" as string,
  /** Ano do © no rodapé. */
  copyrightYear: 2026,
  /** Deixe vazio o que não existir; entradas vazias são ignoradas. */
  social: {
    github: "https://github.com/alephsramosdev" as string,
    linkedin: "https://www.linkedin.com/in/aleph-ramos" as string,
    instagram: "https://www.instagram.com/alephsramosdev" as string,
    /** Usuário do X sem @ (vai para twitter:creator). */
    x: "" as string,
  },
} as const;

/** Redes exibidas no contato e no rodapé (só as preenchidas, na ordem da referência). */
export const contactLinks = [
  { label: "LinkedIn", url: siteConfig.social.linkedin },
  { label: "GitHub", url: siteConfig.social.github },
  { label: "Instagram", url: siteConfig.social.instagram },
].filter((link) => link.url.length > 0);

const MESSAGE = "Olá, Aleph! Vi seu portfólio e quero conversar sobre um projeto.";

/**
 * Para onde vai o "Enviar mensagem": WhatsApp com a mensagem pronta; sem ele,
 * e-mail com assunto e texto; sem ele, o LinkedIn; por último, o GitHub.
 * `null` = nenhum canal configurado (o botão não aparece).
 */
export function contactAction(): { href: string; label: string; external: boolean } | null {
  const { whatsapp, email, social } = siteConfig;
  if (whatsapp) return { href: `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(MESSAGE)}`, label: "Enviar mensagem", external: true };
  if (email)
    return {
      href: `mailto:${email}?subject=${encodeURIComponent("Projeto pelo portfólio")}&body=${encodeURIComponent(MESSAGE)}`,
      label: "Enviar mensagem",
      external: false,
    };
  if (social.linkedin) return { href: social.linkedin, label: "Falar no LinkedIn", external: true };
  if (social.github) return { href: social.github, label: "Ver meu GitHub", external: true };
  return null;
}

/** URLs públicas de perfis, para `sameAs` no JSON-LD. */
export const socialProfiles = [
  siteConfig.social.github,
  siteConfig.social.linkedin,
  siteConfig.social.instagram,
  siteConfig.social.x ? `https://x.com/${siteConfig.social.x}` : "",
].filter((profile) => profile.length > 0);
