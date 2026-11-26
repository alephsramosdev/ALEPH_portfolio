#!/usr/bin/env bash
# Converte uma gravação de tela em mídia otimizada para os cards de projeto.
#
# Uso: npm run video -- <arquivo> <slug> [início em s = 0] [duração em s = 10]
# Ex.: npm run video -- ~/Desktop/erp.mov sistema-erp 2 8
#
# Gera em public/projects/<slug>/:
#   video.mp4   H.264, toca em qualquer navegador
#   video.webm  AV1, bem mais leve (usado quando o navegador suporta)
#   poster.jpg  primeiro quadro, mostrado enquanto o vídeo carrega
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "Uso: npm run video -- <arquivo> <slug> [inicio=0] [duracao=10]" >&2
  exit 1
fi

input="$1"
slug="$2"
start="${3:-0}"
duration="${4:-10}"

[[ -f "$input" ]] || { echo "Arquivo não encontrado: $input" >&2; exit 1; }
[[ "$slug" =~ ^[a-z0-9-]+$ ]] || { echo "Slug inválido (use a-z, 0-9 e -): $slug" >&2; exit 1; }
command -v ffmpeg >/dev/null || { echo "Instale o ffmpeg: brew install ffmpeg" >&2; exit 1; }

out="public/projects/$slug"
mkdir -p "$out"

# 4:3 em 1440×1080 (nítido em telas retina no tamanho do card), 30 fps, sem áudio.
crop="scale=1440:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1440:1080"
vf="$crop,fps=30,format=yuv420p"

echo "→ H.264 (video.mp4)"
ffmpeg -hide_banner -loglevel error -y -ss "$start" -t "$duration" -i "$input" -an \
  -vf "$vf" -c:v libx264 -preset slow -crf 22 -profile:v high -movflags +faststart \
  "$out/video.mp4"

echo "→ AV1 (video.webm)"
SVT_LOG=1 ffmpeg -hide_banner -loglevel error -y -ss "$start" -t "$duration" -i "$input" -an \
  -vf "$vf" -c:v libsvtav1 -preset 6 -crf 34 -g 120 \
  "$out/video.webm"

echo "→ pôster (poster.jpg)"
ffmpeg -hide_banner -loglevel error -y -ss "$start" -i "$input" -frames:v 1 \
  -vf "$crop" -q:v 2 "$out/poster.jpg"

echo
du -h "$out"/*
cat <<EOF

Pronto! No projeto "$slug" em src/config/projects.ts, adicione:

  media: {
    kind: "video",
    mp4: "/projects/$slug/video.mp4",
    av1: "/projects/$slug/video.webm",
    poster: "/projects/$slug/poster.jpg",
  },
EOF
