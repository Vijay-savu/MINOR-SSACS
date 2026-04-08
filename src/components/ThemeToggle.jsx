import { useEffect, useState } from "react";

const STORAGE_KEY = "smart-access-theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEY) || "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <button
      type="button"
      className="secondary-button"
      onClick={() => setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))}
    >
      {theme === "dark" ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
