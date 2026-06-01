"use client";

import React, { useState } from "react";
import { useServerInsertedHTML } from "next/navigation";
import {
  ServerStyleSheet,
  StyleSheetManager,
  ThemeProvider,
} from "styled-components";
import { createTheme } from "./theme";
import { ThemeModeProvider, useThemeMode } from "@/lib/ThemeContext";

function ThemedContent({ children }: { children: React.ReactNode }) {
  const { mode } = useThemeMode();
  const activeTheme = createTheme(mode);
  return <ThemeProvider theme={activeTheme}>{children}</ThemeProvider>;
}

export default function StyledComponentsRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  const [styledComponentsStyleSheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = styledComponentsStyleSheet.getStyleElement();
    styledComponentsStyleSheet.instance.clearTag();
    return <>{styles}</>;
  });

  const inner = (
    <ThemeModeProvider>
      <ThemedContent>{children}</ThemedContent>
    </ThemeModeProvider>
  );

  if (typeof window !== "undefined") {
    return inner;
  }

  return (
    <StyleSheetManager sheet={styledComponentsStyleSheet.instance}>
      {inner}
    </StyleSheetManager>
  );
}
