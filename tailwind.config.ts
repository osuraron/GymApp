import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0D14",
        surface: {
          50: "#1E2638",
          100: "#171D2C",
          200: "#131823",
          300: "#0F131C",
          DEFAULT: "#131823",
        },
        border: {
          subtle: "#1F283B",
          DEFAULT: "#2A364F",
          strong: "#3B4D70",
        },
        primary: {
          DEFAULT: "#CCFF00", // High-vis Neon Lime
          hover: "#B8E600",
          glow: "rgba(204, 255, 0, 0.25)",
        },
        accent: {
          cyan: "#00F0FF",
          ember: "#FF5500",
          amber: "#FFB800",
          rose: "#FF2E63",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 20px -5px rgba(204, 255, 0, 0.3)",
        "glow-sm": "0 0 10px -2px rgba(204, 255, 0, 0.25)",
        "glow-ember": "0 0 20px -5px rgba(255, 85, 0, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
