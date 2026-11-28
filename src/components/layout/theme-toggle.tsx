"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

/** `onDark`: icon colours for use on the blue top bar. */
export default function ThemeToggle({ onDark = false }: { onDark?: boolean }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && prefersDark)) {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggle}
      className={`w-11 h-11 flex items-center justify-center rounded-lg transition-colors ${onDark ? "hover:bg-white/10" : "hover:bg-gray-100 dark:hover:bg-white/10"}`}
      aria-label="Toggle dark mode"
    >
      {dark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className={`w-5 h-5 ${onDark ? "text-white" : "text-text-secondary dark:text-text-dark-secondary"}`} />}
    </button>
  );
}
