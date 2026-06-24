import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./services/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#FFF8E1",
          100: "#FCEFC4",
          200: "#F7DA83",
          300: "#EDC44F",
          400: "#D4A017",
          500: "#C99700",
          600: "#A87900",
          700: "#815C00",
          800: "#5C4307",
          900: "#3E2F0B",
        },
        ink: "#0F172A",
        warm: "#FAF7EF",
      },
      fontFamily: {
        sans: ["var(--font-mulish)", "Mulish", "sans-serif"],
      },
      boxShadow: {
        premium: "0 20px 55px rgba(15, 23, 42, 0.08)",
        card: "0 14px 40px rgba(15, 23, 42, 0.06)",
      },
      borderRadius: {
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
