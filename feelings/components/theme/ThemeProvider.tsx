"use client";

import { createContext, useContext, useEffect, useState } from "react";

type ThemeContextType = {
  theme: string;
  setTheme: (theme: string) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState("romantic");

  // Load saved theme OR auto-detect depending on time
  useEffect(() => {
    const saved = localStorage.getItem("theme");

    if (saved) {
      document.documentElement.setAttribute("data-theme", saved);
      setThemeState(saved);
      return;
    }

    const hour = new Date().getHours();
    let detected = "romantic";

    if (hour >= 5 && hour < 11) detected = "sunrise";
    else if (hour >= 11 && hour < 18) detected = "sunset";
    else detected = "midnight";

    document.documentElement.setAttribute("data-theme", detected);
    setThemeState(detected);
  }, []);

  // Internal setter
  const setTheme = (newTheme: string) => {
    setThemeState(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    // Add transition
    document.documentElement.classList.add("theme-animate");
    setTimeout(() => {
      document.documentElement.classList.remove("theme-animate");
    }, 700);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be inside ThemeProvider");
  return ctx;
};
