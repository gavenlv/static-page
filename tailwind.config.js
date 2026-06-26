/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        ink: {
          950: "#05060B",
          900: "#0B0F1A",
          800: "#10172A",
          700: "#161F38",
          600: "#1E2A44",
        },
        line: {
          DEFAULT: "#1E2A44",
          soft: "#162038",
          strong: "#2A3A5C",
        },
        neon: {
          cyan: "#00F0FF",
          violet: "#7C5CFF",
          amber: "#FFD23F",
          green: "#00FF9F",
          pink: "#FF3D8A",
        },
        text: {
          primary: "#E6EDF3",
          secondary: "#8B95A7",
          muted: "#5A6478",
          dim: "#3F4A60",
        },
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
        display: [
          "JetBrains Mono",
          "Fira Code",
          "ui-monospace",
          "monospace",
        ],
        sans: [
          "IBM Plex Sans",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        "glow-cyan": "0 0 0 1px rgba(0,240,255,0.4), 0 0 24px rgba(0,240,255,0.18)",
        "glow-violet": "0 0 0 1px rgba(124,92,255,0.4), 0 0 24px rgba(124,92,255,0.18)",
        "glow-amber": "0 0 0 1px rgba(255,210,63,0.4), 0 0 24px rgba(255,210,63,0.18)",
        "glow-soft": "0 0 0 1px rgba(0,240,255,0.2), 0 0 12px rgba(0,240,255,0.1)",
      },
      animation: {
        "scanline": "scanline 8s linear infinite",
        "pulse-glow": "pulseGlow 2.4s ease-in-out infinite",
        "fade-up": "fadeUp 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "blink": "blink 1.1s steps(1) infinite",
        "shimmer": "shimmer 3s linear infinite",
        "drift": "drift 14s ease-in-out infinite",
        "marquee": "marquee 40s linear infinite",
        "spin-slow": "spin 18s linear infinite",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 50%": { opacity: "1" },
          "50.01%, 100%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(2%, -1%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
