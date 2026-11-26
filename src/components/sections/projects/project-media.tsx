"use client";

import styled from "@emotion/styled";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectMedia as Media } from "@/config/projects";

/** Largura da mídia nos cards da home (2 colunas no desktop, 1 no celular). */
const SIZES = "(min-width: 768px) 45vw, 100vw";

const fill = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
} as const;

const Video = styled.video(({ theme }) => ({
  ...fill,
  opacity: 0,
  transition: `opacity ${theme.motion.duration.slow} ${theme.motion.easing.standard}`,
  "&[data-playing='true']": { opacity: 1 },
}));

/**
 * Vídeo curto em loop, otimizado:
 * - não baixa nada até o card chegar perto da tela (preload="none");
 * - toca só enquanto está visível e pausa ao sair;
 * - o pôster (via next/image, em AVIF/WebP) aparece na hora e o vídeo
 *   entra por cima com um fade quando o primeiro quadro estiver pronto;
 * - com "reduzir movimento" ligado no sistema, fica só o pôster.
 */
function LazyVideo({
  mp4,
  av1,
  poster,
  sizes,
}: Extract<Media, { kind: "video" }> & { sizes: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Necessário para o autoplay funcionar em todos os navegadores.
    video.muted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.preload = "auto";
          void video.play().catch(() => {
            // Autoplay bloqueado (ex.: modo economia): fica o pôster.
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Image src={poster} alt="" fill sizes={sizes} quality={90} />
      <Video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        data-playing={playing}
        onPlaying={() => setPlaying(true)}
      >
        {av1 && <source src={av1} type='video/webm; codecs="av01.0.08M.08"' />}
        <source src={mp4} type="video/mp4" />
      </Video>
    </>
  );
}

type ProjectMediaProps = {
  media: Media;
  alt: string;
  /** Largura real no layout (padrão: a do card da home). */
  sizes?: string;
};

export function ProjectMedia({ media, alt, sizes = SIZES }: ProjectMediaProps) {
  if (media.kind === "image") {
    return <Image src={media.src} alt={alt} fill sizes={sizes} quality={90} />;
  }
  return <LazyVideo {...media} sizes={sizes} />;
}
