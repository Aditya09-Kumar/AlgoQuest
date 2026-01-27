import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type ThemePreset = "rose" | "red-500" | "red-600" | "crimson";

export interface ThemeColors {
  primary: string;
  primaryHover: string;
  primaryLight: string;
}

export const themePresets: Record<ThemePreset, ThemeColors> = {
  rose: {
    primary: "#f43f5e",
    primaryHover: "#e11d48",
    primaryLight: "#ffe4e6",
  },
  "red-500": {
    primary: "#ef4444",
    primaryHover: "#dc2626",
    primaryLight: "#fee2e2",
  },
  "red-600": {
    primary: "#dc2626",
    primaryHover: "#b91c1c",
    primaryLight: "#fecaca",
  },
  crimson: {
    primary: "#dc143c",
    primaryHover: "#b91c1c",
    primaryLight: "#fecdd3",
  },
};

interface ThemeContextValue {
  theme: ThemePreset;
  setTheme: (theme: ThemePreset) => void;
  colors: ThemeColors;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "algoquest-theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreset>("red-500");

  useEffect(() => {
    // Load theme from localStorage on mount
    const stored = localStorage.getItem(STORAGE_KEY) as ThemePreset | null;
    if (stored && themePresets[stored]) {
      setThemeState(stored);
    }
  }, []);

  useEffect(() => {
    // Update data-theme attribute on document
    document.documentElement.setAttribute("data-theme", theme);
    // Persist to localStorage
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = (newTheme: ThemePreset) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors: themePresets[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
