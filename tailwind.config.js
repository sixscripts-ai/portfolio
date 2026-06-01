/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        lg: "2.5rem",
      },
      screens: {
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        ink: "#07090c",
        surface: "#0c1014",
        raised: "#121821",
        hairline: "#1f2733",
        body: "#e6edf3",
        muted: "#8b96a8",
        phosphor: "#7afcb1",
        amber: "#f5b14a",
        danger: "#ff5d6c",
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        sans: ['"Inter Tight"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "Menlo", "monospace"],
      },
      letterSpacing: {
        widest: "0.22em",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(122,252,177,0.35), 0 0 24px -4px rgba(122,252,177,0.25)",
      },
      keyframes: {
        caret: {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        caret: "caret 1s step-end infinite",
        rise: "rise 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
