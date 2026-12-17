"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { readThemeIsDark, setTheme } from "@/lib/theme";
import { focusRing } from "@/lib/styles";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(readThemeIsDark());
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-background ${focusRing}`}
      aria-label={
        mounted
          ? dark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle theme"
      }
    >
      {mounted ? (
        dark ? (
          <Sun className="h-5 w-5" aria-hidden />
        ) : (
          <Moon className="h-5 w-5" aria-hidden />
        )
      ) : (
        <span className="h-5 w-5" aria-hidden />
      )}
    </button>
  );
}