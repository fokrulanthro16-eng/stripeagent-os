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
        background: "#090C10",
        surface: "#0D1117",
        "surface-card": "rgba(22, 27, 34, 0.65)",
        "neon-cyan": "#00F5FF",
        "neon-indigo": "#6366F1",
        "neon-mint": "#10B981",
        "neon-amber": "#F59E0B",
        "neon-rose": "#F43F5E",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "Courier New", "monospace"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        "neon-cyan": "0 0 25px -5px rgba(0, 245, 255, 0.3)",
        "neon-indigo": "0 0 25px -5px rgba(99, 102, 241, 0.3)",
        "neon-mint": "0 0 25px -5px rgba(16, 185, 129, 0.3)",
        "glass-panel": "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scanline": "scanline 8s linear infinite",
        "card-shimmer": "shimmer 2.5s infinite",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
