import "@emotion/react";
import type { AppTheme } from "@/styles/theme";

declare module "@emotion/react" {
  // Tipa o `theme` recebido em styled/css com os tokens do projeto.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface Theme extends AppTheme {}
}
