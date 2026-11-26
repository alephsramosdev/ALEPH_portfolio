import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import { rootMetadata } from "@/lib/seo/metadata";
import { siteStructuredData } from "@/lib/seo/structured-data";
import { fontVariables } from "@/styles/fonts";
import { darkModeEnabled, palette } from "@/styles/tokens/colors";
import { Providers } from "./providers";

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = darkModeEnabled
  ? {
      themeColor: [
        { media: "(prefers-color-scheme: light)", color: palette.background.light },
        { media: "(prefers-color-scheme: dark)", color: palette.background.dark },
      ],
      colorScheme: "light dark",
    }
  : {
      themeColor: palette.background.light,
      colorScheme: "light",
    };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={siteConfig.language} className={fontVariables}>
      <body>
        <JsonLd data={siteStructuredData()} />
        <Providers>
          <main id="conteudo">{children}</main>
          <SiteFooter />
          {/* Textura de grão por cima de tudo (estilo no CSS global). */}
          <div data-grain="" aria-hidden />
        </Providers>
      </body>
    </html>
  );
}
