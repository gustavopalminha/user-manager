"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import {set} from "@/components/actions/theme.actions";

interface ThemeContextType {
  theme: string | undefined;
  setTheme: (theme: string) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

type ThemeProviderProps = {
  children: ReactNode;
  currentTheme: string;
}

export function ThemeProvider({ children, currentTheme }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeProviderProps['currentTheme']>(currentTheme);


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
