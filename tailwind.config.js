/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "rgb(var(--color-night) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)",
        edge: "rgb(var(--color-edge) / <alpha-value>)",
        chalk: "rgb(var(--color-chalk) / <alpha-value>)",
        mist: "rgb(var(--color-mist) / <alpha-value>)",
        acid: "rgb(var(--color-acid) / <alpha-value>)",
        acidText: "rgb(var(--color-acid-text) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "DM Sans", "system-ui", "sans-serif"],
        serif: ["var(--font-display)", "Space Grotesk", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};
