import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const twitterCreator = siteConfig.social.x
  ? `@${siteConfig.social.x}`
  : undefined;

/** Metadados globais (layout raiz). As páginas herdam e sobrescrevem. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
  creator: siteConfig.author.name,
  keywords: [...siteConfig.keywords],
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: twitterCreator,
  },
  robots: siteConfig.indexable
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

type PageMetadataInput = {
  title: string;
  description?: string;
  /** Caminho da página, ex.: "/projetos/erp". Vira a URL canônica. */
  path: `/${string}`;
};

/**
 * Metadados de uma página interna. O Next substitui `openGraph` e `twitter`
 * por inteiro (não mescla com o layout), então este helper monta os objetos
 * completos para não perder siteName, locale e card.
 */
export function createPageMetadata({
  title,
  description = siteConfig.description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} · ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: twitterCreator,
    },
  };
}
