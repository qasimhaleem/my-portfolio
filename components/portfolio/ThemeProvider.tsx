"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    let rafId = 0;
    try {
      const saved = localStorage.getItem("mq-theme") as Theme | null;
      const initial: Theme = saved === "light" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", initial === "dark");
      if (initial !== "dark") {
        rafId = requestAnimationFrame(() => setTheme(initial));
      }
    } catch {
      document.documentElement.classList.add("dark");
    }
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("mq-theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
