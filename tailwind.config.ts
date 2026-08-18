import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF0F0",
          100: "#FFE0E0",
          200: "#FFC2C2",
          300: "#FF9E9E",
          400: "#FF8E8E",
          500: "#FF6B6B",
          600: "#E85D5D",
          700: "#CC4F4F",
          800: "#993C3C",
          900: "#662828",
        },
        surface: {
          50: "#FFFCF9",
          100: "#FFF8F0",
          200: "#FFF1E3",
          300: "#FFE8D1",
        },
        dark: {
          50: "#E8E8EE",
          100: "#C4C4D0",
          200: "#9D9DB2",
          300: "#757594",
          400: "#58587D",
          500: "#3B3B66",
          600: "#2D2D50",
          700: "#1F1F3A",
          800: "#1A1A2E",
          900: "#121220",
          950: "#0A0A15",
        },
        gold: {
          300: "#FFE566",
          400: "#FFD700",
          500: "#E6C200",
          600: "#CCB000",
        },
      },
      fontFamily: {
        outfit: ["var(--font-outfit)", "Outfit", "sans-serif"],
        inter: ["var(--font-inter)", "Inter", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      borderRadius: {
        card: "1.25rem",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-slow": "marquee 45s linear infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        blob: "blob 20s ease-in-out infinite",
        "blob-reverse": "blob 25s ease-in-out infinite reverse",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "25%": { transform: "translate(30px, -50px) scale(1.1)" },
          "50%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "75%": { transform: "translate(20px, 50px) scale(1.05)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.6" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
