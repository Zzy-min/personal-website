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
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-muted": "var(--surface-muted)",
        mat: "var(--mat)",
        panel: "var(--surface)",
        "panel-soft": "var(--surface-muted)",
        text: "var(--text)",
        muted: "var(--muted)",
        "muted-light": "var(--muted-light)",
        line: "var(--line)",
        "line-dark": "var(--line-dark)",
        accent: {
          DEFAULT: "var(--accent)",
          soft: "var(--accent-soft)",
          warm: "var(--accent-warm)",
        },
        seal: "var(--accent-warm)",
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(27, 25, 23, 0.04)",
        card: "0 2px 14px -2px rgba(27, 25, 23, 0.05), 0 0 0 1px rgba(27, 25, 23, 0.04)",
        "card-hover": "0 8px 28px -6px rgba(27, 25, 23, 0.08), 0 0 0 1px rgba(27, 25, 23, 0.08)",
        glow: "0 10px 24px -6px rgba(27, 25, 23, 0.16)",
        glass: "0 8px 28px 0 rgba(27, 25, 23, 0.04)",
      },
      borderRadius: {
        card: "12px",
        button: "8px",
        badge: "999px",
      },
      fontFamily: {
        sans: [
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        serif: [
          '"Iowan Old Style"',
          '"Palatino Linotype"',
          '"Source Han Serif SC"',
          '"Noto Serif CJK SC"',
          '"Songti SC"',
          '"STSong"',
          "Georgia",
          "serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          '"JetBrains Mono"',
          '"Cascadia Code"',
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      animation: {
        "fade-in": "fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-up": "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "scale-in": "scaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        pulse: "pulse 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.985)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
