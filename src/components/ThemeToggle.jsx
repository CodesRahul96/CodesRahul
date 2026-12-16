"use client";

import React, { useRef } from "react";
import { FaSun, FaMoon, FaDesktop } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle({ className = "" }) {
  const { toggleTheme, theme, resolvedTheme, mounted } = useTheme();
  const buttonRef = useRef(null);

  const handleClick = (e) => {
    e.stopPropagation();
    toggleTheme({ element: buttonRef.current });
  };

  const getLabelAndTitle = () => {
    if (!mounted) {
      return {
        label: "Switch theme mode",
        title: "Theme: System (Auto) — Next: Dark",
      };
    }
    if (theme === "system") {
      const activeText = resolvedTheme === "dark" ? "Dark" : "Light";
      return {
        label: `Current theme: System Auto (${activeText}). Click to switch to Dark theme.`,
        title: `Theme: System (${activeText}) — Next: Dark`,
      };
    }
    if (theme === "dark") {
      return {
        label: "Current theme: Dark. Click to switch to Light theme.",
        title: "Theme: Dark — Next: Light",
      };
    }
    return {
      label: "Current theme: Light. Click to switch to System Auto theme.",
      title: "Theme: Light — Next: System (Auto)",
    };
  };

  const { label, title } = getLabelAndTitle();

  return (
    <button
      ref={buttonRef}
      type="button"
      data-theme-toggle
      suppressHydrationWarning
      onClick={handleClick}
      className={`
        relative flex h-10 w-10 items-center justify-center rounded-full
        border border-edge bg-panel text-chalk
        hover:border-chalk/40 active:scale-90 transition-[color,background-color,border-color,transform] duration-200
        cursor-pointer touch-manipulation shrink-0
        ${className}
      `}
      aria-label={label}
      title={title}
    >
      <div className="relative w-4 h-4 flex items-center justify-center pointer-events-none">
        <FaDesktop
          className={`
            text-[12px] text-acidText transition-all duration-300 absolute
            ${!mounted || theme === "system" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}
          `}
        />
        <FaMoon
          className={`
            text-[13px] text-acidText transition-all duration-300 absolute
            ${mounted && theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}
          `}
        />
        <FaSun
          className={`
            text-[14px] text-amber-600 transition-all duration-300 absolute
            ${mounted && theme === "light" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"}
          `}
        />
      </div>
    </button>
  );
}
