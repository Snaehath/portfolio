import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

/** The initial theme is set by the inline script in index.html, before first paint. */
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", next);
    setTheme(next);
  };

  return { theme, toggleTheme };
};
