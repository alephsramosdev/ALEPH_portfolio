/**
 * Endereço das imagens do site.
 *
 * Em produção, as imagens vêm do bucket R2 da Cloudflare (aleph-portfolio),
 * organizadas em pastas:
 *
 *   /projects/<slug>/molde-capa.png      → projetos/<slug>/capa.png
 *   /projects/<slug>/molde-galeria-N.png → projetos/<slug>/galeria-N.png
 *   /images/<arquivo>                    → site/<arquivo>
 *
 * Em desenvolvimento, saem de /public (a arte nova aparece na hora). Depois de
 * trocar uma imagem em /public, rode `npm run assets:sync` para subir ao bucket.
 * A mesma regra está em scripts/sync-assets.mjs.
 */
export const ASSETS_URL =
  process.env.NEXT_PUBLIC_ASSETS_URL ??
  (process.env.NODE_ENV === "production" ? "https://pub-c28b2efe3f7b4a7592d943096605b092.r2.dev" : "");

/** Caminho em /public → URL da imagem (no bucket, em produção). */
export function asset(src: string): string;
export function asset(src: string | undefined): string | undefined;
export function asset(src: string | undefined) {
  if (!src || !ASSETS_URL || !src.startsWith("/")) return src;
  const project = src.match(/^\/projects\/([^/]+)\/molde-(.+)$/);
  if (project) return `${ASSETS_URL}/projetos/${project[1]}/${project[2]}`;
  const image = src.match(/^\/images\/(.+)$/);
  if (image) return `${ASSETS_URL}/site/${image[1]}`;
  return src;
}
