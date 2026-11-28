import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  compiler: {
    // Labels legíveis nas classes em dev e source maps para o Emotion.
    emotion: true,
  },
  images: {
    // AVIF primeiro (mais leve), WebP como alternativa.
    formats: ["image/avif", "image/webp"],
    // 90 para as mídias dos projetos, que precisam de muita qualidade.
    qualities: [75, 90],
    // Imagens do bucket R2 (produção). Ver src/lib/asset.ts.
    remotePatterns: [new URL("https://pub-c28b2efe3f7b4a7592d943096605b092.r2.dev/**")],
  },
};

export default nextConfig;
