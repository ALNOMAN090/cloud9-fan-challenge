import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./game/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#030711",
          900: "#050b18",
          850: "#071120",
          800: "#0a1628",
          700: "#0f2038",
          600: "#16304e",
          500: "#21415f",
        },
        neon: {
          cyan: "#22d3ee",
          sky: "#38bdf8",
          blue: "#3b82f6",
          indigo: "#818cf8",
          gold: "#fbbf24",
          red: "#fb7185",
          green: "#34d399",
        },
      },
      fontFamily: {
        display: ['"Chakra Petch"', "Bahnschrift", "ui-sans-serif", "sans-serif"],
        sans: ['"Inter Variable"', "Inter", "Segoe UI", "ui-sans-serif", "sans-serif"],
        mono: ["ui-monospace", "Cascadia Code", "Consolas", "monospace"],
      },
      boxShadow: {
        "glow-cyan": "0 0 0 1px rgba(34,211,238,.22), 0 0 32px rgba(34,211,238,.18)",
        "glow-strong": "0 0 0 1px rgba(34,211,238,.4), 0 0 48px rgba(34,211,238,.28)",
        "inner-line": "inset 0 1px 0 0 rgba(255,255,255,.06)",
        panel: "0 24px 80px -24px rgba(0,0,0,.8), inset 0 1px 0 0 rgba(255,255,255,.05)",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(34,211,238,.12), transparent 65%)",
        "grid-lines":
          "linear-gradient(rgba(56,189,248,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.055) 1px, transparent 1px)",
        "hero-glow":
          "radial-gradient(circle at 70% 20%, rgba(34,211,238,.16), transparent 45%), radial-gradient(circle at 20% 80%, rgba(59,130,246,.12), transparent 50%)",
      },
      backgroundSize: {
        grid: "56px 56px",
      },
      keyframes: {
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-soft": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(1.5deg)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "spin-reverse": {
          to: { transform: "rotate(-360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.04)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "ping-soft": {
          "0%": { transform: "scale(.9)", opacity: "0.8" },
          "70%, 100%": { transform: "scale(1.6)", opacity: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "float-y": "float-y 6s ease-in-out infinite",
        "float-soft": "float-soft 8s ease-in-out infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        "spin-reverse": "spin-reverse 32s linear infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        scan: "scan 9s linear infinite",
        marquee: "marquee 28s linear infinite",
        shimmer: "shimmer 2.8s linear infinite",
        "ping-soft": "ping-soft 2.4s cubic-bezier(0,0,.2,1) infinite",
        "fade-up": "fade-up .5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
