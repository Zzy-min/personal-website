"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "paper" | "ink";

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("paper");

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === "ink" || current === "paper") {
      setTheme(current);
    }
  }, []);

  const toggle = () => {
    const next: ThemeMode = theme === "paper" ? "ink" : "paper";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("qling-theme", next);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "paper" ? "切换到深色主题" : "切换到浅色纸张主题"}
      title={theme === "paper" ? "切换到深色主题" : "切换到浅色纸张主题"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-dark hover:text-text"
    >
      {theme === "paper" ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
    </button>
  );
}
