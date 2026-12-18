import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";
const themeKey = "ecf-academy-theme-v1";

function systemTheme(): Theme {
  return typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function readTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(themeKey);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Sem armazenamento: usa a preferência do sistema.
  }
  return systemTheme();
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute("content", theme === "light" ? "#FFFFFF" : "#0B0F0D");
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(themeKey, next);
      } catch {
        // A escolha vale apenas para esta visita.
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
