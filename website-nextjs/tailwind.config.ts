import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050505",
        bg2: "#0a0a0d",
        gold: { DEFAULT: "#D4AF37", light: "#f3e2a6", deep: "#9a7d2a" },
        ink: "#f5f5f7",
        muted: "#9b9ba3",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: { container: "1240px" },
    },
  },
  plugins: [],
};
export default config;
