import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#FAF7F2",
          200: "#F3EDE3",
        },
        espresso: {
          DEFAULT: "#1C1410",
          800: "#2A211C",
          600: "#3D3229",
          400: "#6B5B4F",
        },
        cinnamon: {
          DEFAULT: "#8B5E3C",
          light: "#A67B52",
          dark: "#6B4528",
        },
        oat: {
          DEFAULT: "#C4A574",
          light: "#D4BC94",
        },
        sage: {
          DEFAULT: "#5C6B5A",
          light: "#7A8F78",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
