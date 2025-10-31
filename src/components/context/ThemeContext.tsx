"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {get, set} from "@/components/actions/theme.actions";

interface ThemeContextType {
  theme: string | undefined;
  setTheme: (theme: string) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<string | undefined>(undefined);

  useEffect(() => {
    (async () => {
      const value = await get();
      setThemeState(value);
    })();
  }, []);

  const setTheme = async (newTheme: string) => {
    await set(newTheme);
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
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
