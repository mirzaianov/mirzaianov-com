"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

export const ThemeProvider = ({ children, ...props }: ThemeProviderProps) => (
  // next-themes injects an inline script to avoid theme flashing on load.
  // React/Next dev mode warns about that script, but production behavior is expected.
  <NextThemesProvider {...props}>{children}</NextThemesProvider>
);
