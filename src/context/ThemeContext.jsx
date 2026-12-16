"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const ThemeContext = createContext({
  theme: "system",
  resolvedTheme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
  resetToSystem: () => {},
  mounted: false,
});

/**
 * Synchronously applies theme classes and meta theme-color to the DOM.
 */
function applyThemeToDOM(resolved) {
  if (typeof document === "undefined") return;
  const isDark = resolved === "dark";
  const root = document.documentElement;

  if (isDark) {
    root.classList.add("dark");
    root.classList.remove("light");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
    root.style.colorScheme = "light";
  }

  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", isDark ? "#08080A" : "#FAF9F6");
}

/**
 * Resolves active appearance based on current theme preference and OS preference.
 */
function resolveAppearance(targetTheme) {
  if (targetTheme === "dark") return "dark";
  if (targetTheme === "light") return "light";
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "dark";
}

/**
 * Reads initial theme from storage or DOM.
 */
function getSavedTheme() {
  if (typeof window === "undefined") return "system";
  try {
    const saved = localStorage.getItem("app-theme") || localStorage.getItem("theme");
    if (saved === "light" || saved === "dark" || saved === "system") {
      return saved;
    }
  } catch (_) {}
  return "system";
}

export function getNextTheme(currentTheme) {
  const osTheme = resolveAppearance("system");
  if (currentTheme === "system") {
    return osTheme === "dark" ? "light" : "dark";
  }
  if (osTheme === "dark") {
    return currentTheme === "light" ? "dark" : "system";
  }
  return currentTheme === "dark" ? "light" : "system";
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("system");
  const [resolvedTheme, setResolvedTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  const themeRef = useRef(theme);
  const activeTransitionRef = useRef(null);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Initial client boot synchronization
  useEffect(() => {
    const initialTheme = getSavedTheme();
    const initialResolved = resolveAppearance(initialTheme);

    setThemeState(initialTheme);
    setResolvedTheme(initialResolved);
    applyThemeToDOM(initialResolved);
    setMounted(true);
  }, []);

  // Real-time OS color-scheme listener with backward compatibility
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemChange = (e) => {
      if (themeRef.current === "system") {
        const isDark = typeof e.matches === "boolean" ? e.matches : mq.matches;
        const newResolved = isDark ? "dark" : "light";
        setResolvedTheme(newResolved);
        applyThemeToDOM(newResolved);
      }
    };

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handleSystemChange);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(handleSystemChange);
    }

    return () => {
      if (typeof mq.removeEventListener === "function") {
        mq.removeEventListener("change", handleSystemChange);
      } else if (typeof mq.removeListener === "function") {
        mq.removeListener(handleSystemChange);
      }
    };
  }, []);

  /**
   * Directly sets the theme: "system" | "light" | "dark"
   */
  const setTheme = (nextTheme) => {
    const validTheme = nextTheme === "light" || nextTheme === "dark" ? nextTheme : "system";
    const nextResolved = resolveAppearance(validTheme);

    themeRef.current = validTheme;
    setThemeState(validTheme);
    setResolvedTheme(nextResolved);
    applyThemeToDOM(nextResolved);

    try {
      localStorage.setItem("app-theme", validTheme);
      localStorage.setItem("theme", validTheme);
    } catch (_) {}
  };

  /**
   * Resets theme to system auto mode
   */
  const resetToSystem = () => {
    setTheme("system");
  };

  /**
   * Smooth 3-state theme toggle with GPU-composited crossfade:
   * Cycles System -> Opposite -> Remaining -> System
   */
  const toggleTheme = () => {
    const currentResolved = resolveAppearance(themeRef.current);
    const nextTheme = getNextTheme(themeRef.current);
    const nextResolved = resolveAppearance(nextTheme);

    const commitThemeChange = () => {
      themeRef.current = nextTheme;
      setThemeState(nextTheme);
      setResolvedTheme(nextResolved);
      applyThemeToDOM(nextResolved);
      try {
        localStorage.setItem("app-theme", nextTheme);
        localStorage.setItem("theme", nextTheme);
      } catch (_) {}
    };

    // Instant switch when appearance doesn't change or reduced-motion is preferred
    if (
      currentResolved === nextResolved ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      commitThemeChange();
      return;
    }

    // Native GPU crossfade via View Transitions API
    if (typeof document !== "undefined" && typeof document.startViewTransition === "function") {
      if (activeTransitionRef.current) {
        try {
          activeTransitionRef.current.skipTransition();
        } catch (_) {}
        activeTransitionRef.current = null;
      }

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          commitThemeChange();
        });
      });

      activeTransitionRef.current = transition;

      transition.finished.finally(() => {
        if (activeTransitionRef.current === transition) {
          activeTransitionRef.current = null;
        }
      });
      return;
    }

    commitThemeChange();
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        toggleTheme,
        setTheme,
        resetToSystem,
        mounted,
      }}
    >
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