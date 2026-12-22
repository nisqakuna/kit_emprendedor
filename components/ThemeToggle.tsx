"use client";

import { useEffect } from "react";

const STORAGE_KEY = "nisqakuna-theme";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  // Keep following the system theme while the visitor has not chosen one.
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");

    const syncWithSystem = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch {
        saved = null;
      }
      if (saved !== "light" && saved !== "dark") {
        applyTheme(systemTheme());
      }
    };

    const syncWithOtherTabs = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      if (event.newValue === "light" || event.newValue === "dark") {
        applyTheme(event.newValue);
      } else {
        applyTheme(systemTheme());
      }
    };

    query.addEventListener("change", syncWithSystem);
    window.addEventListener("storage", syncWithOtherTabs);
    return () => {
      query.removeEventListener("change", syncWithSystem);
      window.removeEventListener("storage", syncWithOtherTabs);
    };
  }, []);

  function toggleTheme() {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : systemTheme();
    const next: Theme = current === "dark" ? "light" : "dark";

    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode): the theme still changes for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Cambiar entre tema claro y oscuro"
      title="Cambiar tema"
      className={`inline-flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full border border-line-strong bg-transparent p-0 text-ink transition-colors duration-200 hover:border-accent hover:text-accent ${className}`}
    >
      {/* Moon: shown in light mode (click to switch to dark). */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className="h-[19px] w-[19px] dark:hidden"
      >
        <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
      </svg>
      {/* Sun: shown in dark mode (click to switch to light). */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className="hidden h-[19px] w-[19px] dark:block"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}
