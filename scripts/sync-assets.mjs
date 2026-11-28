#!/usr/bin/env node
/**
 * Sobe as imagens do site para o bucket R2 (Cloudflare), organizadas:
 *
 *   public/projects/<slug>/molde-capa.png       → projetos/<slug>/capa.png
 *   public/projects/<slug>/molde-roda.png       → projetos/<slug>/roda.png
 *   public/projects/<slug>/molde-galeria-N.png  → projetos/<slug>/galeria-N.png
 *   public/images/<arquivo>                     → site/<arquivo>
 *
 * A mesma regra está em src/lib/asset.ts (o site monta a URL igual).
 *
 * Uso: npm run assets:sync            (todas)
 *      npm run assets:sync -- erp-fast (só um projeto)
 * Precisa do wrangler logado (npx wrangler login).
 */
import { execFile } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const BUCKET = process.env.R2_BUCKET ?? "aleph-portfolio";
const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID ?? "88017d8da876b6db01460c4dd2d962f6";
const WRANGLER = process.env.WRANGLER_BIN ?? "npx";
const WRANGLER_ARGS = process.env.WRANGLER_BIN ? [] : ["wrangler"];
const only = process.argv[2];
const root = path.join(process.cwd(), "public");

const TYPES = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml" };

/** Arquivos a subir: [caminho local, chave no bucket]. */
const files = [];
for (const slug of readdirSync(path.join(root, "projects"))) {
  if (only && slug !== only) continue;
  const dir = path.join(root, "projects", slug);
  if (!statSync(dir).isDirectory()) continue;
  for (const name of readdirSync(dir)) {
    if (!name.startsWith("molde-")) continue; // mídias antigas (vídeo, pôster) não sobem
    files.push([path.join(dir, name), `projetos/${slug}/${name.replace(/^molde-/, "")}`]);
  }
}
if (!only) {
  for (const name of readdirSync(path.join(root, "images"))) {
    files.push([path.join(root, "images", name), `site/${name}`]);
  }
}

// Nomes fixos (a arte nova substitui a antiga): cache de 1 dia no navegador/CDN.
const put = async ([file, key]) => {
  const type = TYPES[path.extname(file).toLowerCase()] ?? "application/octet-stream";
  await run(WRANGLER, [...WRANGLER_ARGS, "r2", "object", "put", `${BUCKET}/${key}`, "--file", file, "--content-type", type, "--cache-control", "public, max-age=86400", "--remote"], {
    env: { ...process.env, CLOUDFLARE_ACCOUNT_ID: ACCOUNT },
  });
  console.log("✓", key);
};

// Seis envios por vez.
let failed = 0;
const queue = [...files];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let item = queue.shift(); item; item = queue.shift()) {
      await put(item).catch((error) => {
        failed++;
        console.error("✗", item[1], error.stderr?.split("\n").find((line) => line.includes("ERROR")) ?? error.message);
      });
    }
  }),
);
console.log(`\n${files.length - failed}/${files.length} arquivos em ${BUCKET}.`);
if (failed) process.exit(1);
