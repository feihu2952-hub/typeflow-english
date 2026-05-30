import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
        serif: ["'Crimson Pro'", "Georgia", "serif"],
        sans: ["'Noto Sans SC'", "system-ui", "sans-serif"],
      },
      colors: {
        bg: {
          base: "#060c14",
          card: "#0a1628",
          subtle: "#0f1e2e",
          border: "#1e293b",
          border2: "#334155",
        },
        text: {
          primary: "#e2e8f0",
          secondary: "#94a3b8",
          muted: "#475569",
          ghost: "#1e3a5f",
        },
        accent: {
          blue: "#38bdf8",
          green: "#34d399",
          yellow: "#fbbf24",
          red: "#f87171",
          purple: "#a78bfa",
          orange: "#fb923c",
          pink: "#f472b6",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.22s ease",
        "flash-green": "flashGreen 0.28s ease",
        "flash-red": "flashRed 0.28s ease",
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        flashGreen: {
          "0%, 100%": { background: "#060c14" },
          "40%": { background: "#071a10" },
        },
        flashRed: {
          "0%, 100%": { background: "#060c14" },
          "40%": { background: "#1a0707" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
