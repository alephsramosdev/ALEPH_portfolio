"use client";

import { ThemeProvider } from "@emotion/react";
import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { EmotionRegistry } from "@/lib/emotion-registry";
import { GlobalStyles } from "@/styles/global-styles";
import { theme } from "@/styles/theme";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <EmotionRegistry>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <SmoothScroll />
        {children}
      </ThemeProvider>
    </EmotionRegistry>
  );
}
