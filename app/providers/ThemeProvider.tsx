"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface Theme {
  accent: "orange" | "lime" | "rust";
  display: "bricolage" | "anton";
  hero: "sage" | "forest" | "paper";
}

const defaultTheme: Theme = { accent: "lime", display: "anton", hero: "sage" };

interface ThemeCtx {
  theme: Theme;
  setTheme: (t: Partial<Theme>) => void;
}

const Ctx = createContext<ThemeCtx>({ theme: defaultTheme, setTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("muifel-theme") || "{}");
      setThemeState((prev) => ({ ...prev, ...stored }));
    } catch {}
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-accent", theme.accent);
    root.setAttribute("data-display", theme.display);
    root.setAttribute("data-hero", theme.hero);
  }, [theme]);

  function setTheme(patch: Partial<Theme>) {
    setThemeState((prev) => {
      const next = { ...prev, ...patch };
      try { localStorage.setItem("muifel-theme", JSON.stringify(next)); } catch {}
      return next;
    });
  }

  return <Ctx.Provider value={{ theme, setTheme }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
