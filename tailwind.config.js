/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#05070e",
          deep: "#03050a",
          layer: "#0a0f1e",
          monolith: "#111727",
        },
        acid: {
          DEFAULT: "#c8ff00",
          dim: "#a3d100",
        },
        ink: {
          DEFAULT: "#f2f5fa",
          muted: "#9aa7c0",
          subtle: "#657491",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
