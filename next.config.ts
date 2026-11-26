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
  },
};

export default nextConfig;
