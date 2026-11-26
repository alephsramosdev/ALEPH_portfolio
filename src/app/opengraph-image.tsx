import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { ogFonts } from "@/lib/og/fonts";
import { palette } from "@/styles/tokens/colors";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagem de compartilhamento (Open Graph e X). Gerada no build.
export default function OpengraphImage() {
  const host = new URL(siteConfig.url).host;
  const secondary = palette.secondaryLabel.light;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: palette.background.light,
          color: palette.label.light,
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: secondary }}>
          {siteConfig.author.jobTitle}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Instrument Serif",
            fontSize: 148,
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
          }}
        >
          <span>{siteConfig.name}</span>
          <span style={{ fontStyle: "italic", color: secondary }}>
            Portfólio
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            fontSize: 26,
            fontWeight: 500,
            color: secondary,
          }}
        >
          {host}
        </div>
      </div>
    ),
    { ...size, fonts: ogFonts },
  );
}
