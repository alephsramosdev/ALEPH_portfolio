import { siteConfig } from "@/config/site";
import { palette } from "@/styles/tokens/colors";

type MonogramProps = {
  /** Lado do ícone em px. */
  size: number;
  /** Cantos arredondados (o iOS já aplica a máscara no apple-icon). */
  rounded: boolean;
};

/** Inicial do nome na serifada, usada no favicon e no ícone da Apple. */
export function Monogram({ size, rounded }: MonogramProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: palette.black.light,
        color: palette.white.light,
        borderRadius: rounded ? size * 0.22 : 0,
        fontFamily: "Instrument Serif",
        fontSize: size * 0.82,
        lineHeight: 1,
      }}
    >
      {siteConfig.name.charAt(0)}
    </div>
  );
}
